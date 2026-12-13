---
title: "Справочник клиента"
---

# Справочник клиента GoyGram

`GoyGram` — публичный клиент Bot API и MTProto. Полные примеры запуска есть в [быстром старте Bot API](/ru/docs/Quick-Start-Bot-API) и [быстром старте MTProto](/ru/docs/Quick-Start-MTProto-Userbot).

| Задача | Параметры |
| --- | --- |
| Бот на Bot API | `bot_token` |
| Пользовательский аккаунт MTProto | `api_id`, `api_hash` и постоянный `session_name` или объект `Session` |
| Один бот через оба API | `bot_token`, `api_id`, `api_hash` и отдельная сессия бота |
| Маршрут помощников по умолчанию | `default_transport="api"`, `"mtproto"` или `"auto"` |
| Проверка известных параметров Bot API | `dev_validate=True` |
| Без обновления схемы MTProto из сети | `offline_schema=True` с подготовленным локальным кэшем |
| Состояние, которое переживает перезапуск | `fsm_storage=SQLiteStorage(...)` или своё асинхронное хранилище |

Остальные настройки webhook, прокси и обработки событий смотрите в [конфигурации](/ru/docs/Configuration-and-Transports).

## Запуск, остановка и маршрут

- `await app.run()` запускает обработчики и настроенные источники обновлений. `app.stop()` запрашивает остановку; `await app.close()` закрывает ресурсы, если вы управляете запуском самостоятельно.
- `app.send_msg(chat_id, text, via="api")` выбирает транспорт. Префикс `bot:` или `mt:` тоже задаёт маршрут для помощников.
- `app.send_message(chat_id=..., text=...)` вызывает Bot API, а `app.mt_messages_send_message(...)` вызывает MTProto. Прямые методы не используют `via=`.
- `async with app.using("mtproto"):` меняет маршрут в блоке. `app.switch("mtproto")` задаёт маршрут по умолчанию.

## Основные помощники

- `on_msg`, `on_cmd`, `on_cb`, `on_poll`, `on_member` и `on_update` регистрируют асинхронные [обработчики](/ru/docs/Handlers-and-Updates).
- `app.me` хранит известный ID своего аккаунта. `await app.get_me(refresh=False)` запрашивает и кэширует данные.
- `send_photo`, `send_doc`, `send_media_group` и `download_media` работают с [файлами и медиа](/ru/docs/Files-and-Media).
- `iter_history(chat_id, limit=0, batch=100, via=None)`, `iter_dialogs` и `iter_search` подгружают результаты MTProto по мере чтения.
- `ask(chat_id, text)` отправляет сообщение и ждёт подходящий [ответ](/ru/docs/Scheduling-and-Background-Work).
- `vote_poll(chat_id, msg_id, options)` принимает позиции с нуля или байтовые идентификаторы [ответов в опросе](/ru/docs/Polling-and-Membership).
- `set_state`, `get_state` и `clear_state` работают со стандартным хранилищем в памяти. Для асинхронного хранилища используйте [методы `app.fsm.a*`](/ru/docs/Keyboards-Formatting-and-State).

## Прямые методы

GoyGram разрешает имена методов во время работы и поставляет подсказки типов для известных запросов. См. [вызовы Bot API](/ru/docs/Bot-API-Calls) и [вызовы MTProto](/ru/docs/MTProto-Calls). Встроенные помощники можно посмотреть через `app.help()`.

## Что нового в 2.0

- [Сетевой движок MTProto](/ru/docs/Native-Networking)
- [Секретные чаты](/ru/docs/Secret-Chats)
- [Голосовые звонки, видео и трансляции](/ru/docs/Voice-Video-and-Live-Streams)
