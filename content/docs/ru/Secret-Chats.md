---
title: Секретные чаты
---

# Секретные чаты

Секретные чаты GoyGram 2.0 работают через **пользовательскую сессию MTProto**, не через Bot API. Идентификатор секретного чата не совпадает с ID собеседника. Для ответа и удаления сообщений нужен `random_id`, а не ID обычного сообщения Telegram.

## Как создать и проверить чат

Зарегистрируйте обработчики до `await app.run()`. После запуска вызывающая сторона отправляет приглашение. Принимающая сторона получает событие, но ничего не принимает автоматически.

```python
async def request_secret_chat(app, user):
    pending = await app.start_secret_chat(user)
    return pending["chat_id"]


async def accept_approved_request(app, secret_chat_id):
    return await app.accept_secret_chat(secret_chat_id)
```

В `@app.on_secret_request` возьмите `event.chat_id` и `event.get("peer_id")`, покажите запрос пользователю и вызовите принятие только после его согласия. На стороне инициатора дождитесь события `@app.on_secret_update` с `event.get("action") == "ready"`. `app.get_secret_chat(chat_id)` показывает состояние одного чата, `app.secret_chats()` перечисляет локально известные чаты. Перед отправкой чувствительных данных сравните отпечаток с собеседником по отдельному доверенному каналу: `app.secret_fingerprint(chat_id)` возвращает `key_fingerprint`, `bytes`, `sha1_hex` и `sha256_hex`.

## Текст, файлы и события

```python
from pathlib import Path


async def share_report(app, chat_id):
    await app.send_secret(chat_id, "<b>Отчёт готов</b>", parse_mode="HTML")
    await app.send_secret_file(chat_id, Path("report.pdf"), caption="Отчёт за квартал")
```

- `send_secret(chat_id, text, *, parse_mode, entities, media, ttl, reply_to_random_id, silent, via_bot_name, grouped_id)` отправляет текст или заранее сформированный объект медиа. Необязательные аргументы можно пропустить. `reply_to_random_id` берётся из входящего секретного сообщения.
- `send_secret_file(chat_id, source, *, caption, parse_mode, media_type, mime_type, file_name, thumb, thumb_w, thumb_h, w, h, duration, ttl, reply_to_random_id, silent, part_size, progress)` принимает локальный путь или байты. Передайте путь, чтобы библиотека читала содержимое частями.
- `download_secret_file(file_info, key, iv, size, destination=None, *, limit=524288, progress=None)` принимает описание зашифрованного файла, ключ, IV и исходный размер из входящего сообщения. Возвращает расшифрованные байты либо `Path`, если задан путь. Не записывайте ключи и расшифрованные данные в журналы.
- `@app.on_secret_message` работает отдельно от `@app.on_msg`. Используйте `event.get("text")` и `event.get("random_id")`.


```python
async def save_secret_attachment(app, event, destination):
    file_info = event.get("file")
    media = event.get("media")
    if not file_info or not media or not {"key", "iv", "size"} <= media.keys():
        return None
    return await app.download_secret_file(
        file_info, media["key"], media["iv"], media["size"], destination
    )
```

| Вызов | Что делает |
| --- | --- |
| `await app.set_secret_ttl(chat_id, seconds)` | Отправляет настройку времени жизни в секундах. Свои журналы и резервные копии нужно чистить отдельно. |
| `await app.read_secret(chat_id, max_date, random_ids=[...])` | Отмечает историю прочитанной до указанной Unix-метки; дополнительно можно подтвердить отдельные сообщения. |
| `await app.send_secret_typing(chat_id, typing=True)` | Включает или выключает индикатор набора. |
| `await app.delete_secret_messages(chat_id, random_ids)` | Отправляет действие удаления по ID секретных сообщений. |
| `await app.flush_secret_history(chat_id)` | Отправляет действие очистки истории. |
| `await app.discard_secret_chat(chat_id, delete_history=False)` | Закрывает чат; удаление истории запрашивается отдельно флагом. |

`@app.on_secret_read` получает подтверждения прочтения, `@app.on_secret_screenshot` — уведомления от другого клиента о снимке экрана, `@app.on_secret_update` — изменения TTL, набора, истории и состояния. Эти события не гарантируют запрет скриншотов или удаление данных на чужом устройстве.

В постоянной сессии состояние хранится в отдельном зашифрованном файле `.secret`. Перед резервным копированием штатно остановите приложение; переносите этот файл вместе с хранилищем, сохраняя имя сессии и ключ. Экспорт строки сессии не переносит секретные чаты. См. [сессии и аутентификацию](/ru/docs/Sessions-and-Authentication).
