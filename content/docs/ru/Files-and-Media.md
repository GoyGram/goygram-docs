---
title: "Файлы и медиа"
---

# Файлы и медиа

Помощники GoyGram выбирают транспорт и подготавливают загрузку:

```python
from pathlib import Path

await app.send_doc(chat_id, Path("report.pdf"), caption="Отчёт", via="api")
await app.send_photo(chat_id, Path("preview.jpg"), via="mtproto")
```

`Path` обозначает локальный файл. В Bot API для уже загруженного медиа можно передать `file_id`, а где это поддерживает Telegram, и URL:

```python
await app.send_doc(chat_id, file_id, caption="Отчёт из Telegram", via="api")
await app.sendDocument(chat_id=chat_id, document=file_id)
```

Вторая команда вызывает Bot API напрямую: она использует параметр Telegram `document=` и не принимает `via=`. Для загрузки байтов укажите имя файла:

```python
await app.send_media(chat_id, report_bytes, "document", file_name="report.pdf", via="api")
```

## Скачивание

Передайте исходное сообщение и путь к файлу:

```python
await app.download_media(msg, "attachment.bin")
```

Для Bot API `await app.download_file(file_id)` возвращает байты, а `await app.download_file(file_id, "attachment.bin")` записывает файл. В MTProto GoyGram может обновить истёкшую ссылку на файл и повторить загрузку, если ему известно исходное сообщение.

## Пересылка и копирование

```python
await app.forward_msg(msg.chat_id, msg.id, to=destination_chat, via="api")
await app.copy_msg(msg.chat_id, msg.id, to=destination_chat, via="api")
```

Об альбомах и других типах медиа читайте в [справочнике помощников](/ru/docs/Sugar-API), о прямых TL-конструкторах — в [вызовах MTProto](/ru/docs/MTProto-Calls).

## Что нового в 2.0

Для параллельной передачи см. [сетевой движок](/ru/docs/Native-Networking). Для шифрованных файлов используйте [отдельный API секретных чатов](/ru/docs/Secret-Chats).
