---
title: Вызовы Bot API
---

# Вызовы Bot API

Чтобы включить Bot API, передайте `GoyGram(bot_token=...)`. Используйте названия параметров из документации Telegram. При успешном вызове получите значение `result`, без внешней HTTP-обёртки:

```python
sent = await app.send_message(chat_id=chat_id, text="Привет!")
await app.delete_message(chat_id=chat_id, message_id=sent["message_id"])
```

`send_message` и `sendMessage` обращаются к одному и тому же Bot API endpoint и имеют одинаковые подсказки типов. `send_msg(chat_id, text, via="api")` — обёртка с выбором транспорта. Префикс вроде `"bot:123"` работает у обёртки, а не в параметрах Telegram.

Если snake_case имя уже занято обёрткой, укажите endpoint явно: `await app.bot_req("getChat", chat_id=chat_id)`. Это же подходит для вычисляемых имён. Типизированные методы в стабах сгруппированы по категориям; у сырого `bot_req` общая сигнатура. См. [имена и типизацию](/ru/docs/Method-Names-and-Typing).

## Проверки и ошибки

`dev_validate=True` включает локальную проверку параметров известных методов до HTTP. По умолчанию она выключена; новые неизвестные методы остаются доступными. Telegram всё равно проверяет права и параметры самостоятельно.

В `goygram.errors` есть `BotAPIError` и более конкретные ошибки: `BotAPIBadRequestError`, `BotAPIUnauthorizedError`, `BotAPIForbiddenError`, `BotAPINotFoundError`. Для ограничения частоты используется `FloodWaitError` с полем `seconds`. Не логируйте токен и полный запрос.

Смотрите [справочник Telegram](https://core.telegram.org/bots/api) и [конфигурацию транспортов](/ru/docs/Configuration-and-Transports).
