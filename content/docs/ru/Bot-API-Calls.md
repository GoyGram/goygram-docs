---
title: "Вызовы Bot API"
---

# Вызовы Bot API

Чтобы включить Bot API, создайте клиент с `GoyGram(bot_token=...)`. Передавайте параметры с именами из документации Telegram. При успешном вызове GoyGram возвращает содержимое `result`, без HTTP-обёртки.

```python
sent = await app.send_message(chat_id=chat_id, text="Привет!")
await app.delete_message(chat_id=chat_id, message_id=sent["message_id"])
```

Можно использовать официальное имя, например `app.sendMessage(...)`. Это особенно полезно, если имя в стиле Python уже занято помощником. `app.getChat(chat_id=chat_id)` вызывает Bot API напрямую. `app.get_chat(chat_id, via="api")` выбирает транспорт и может вернуть данные из кэша.

`send_message(...)` всегда обращается к Bot API. А `send_msg(chat_id, text, via="api")` — это помощник, который умеет выбрать транспорт. Префиксы вроде `"bot:123"` предназначены для помощников, а не для прямых параметров Telegram.

В разработке можно включить `dev_validate=True`, чтобы известные параметры Bot API проверялись до запроса. По умолчанию эта проверка выключена.

Смотрите [документацию Telegram](https://core.telegram.org/bots/api) и [выбор транспорта](/ru/docs/Configuration-and-Transports).
