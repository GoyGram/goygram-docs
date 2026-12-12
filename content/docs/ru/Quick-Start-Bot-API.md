---
title: "Быстрый старт: Bot API"
---

# Быстрый старт: Bot API

[Установите GoyGram](/ru/docs/Installation), создайте бота у [BotFather](https://t.me/BotFather) и задайте токен в переменной окружения `TELEGRAM_BOT_TOKEN`. Сохраните этот код в `bot.py`:

```python
import asyncio
import os

from goygram import GoyGram

app = GoyGram(bot_token=os.environ["TELEGRAM_BOT_TOKEN"])

@app.on_cmd("start")
async def start(msg):
    await msg.reply("Привет от GoyGram!")

if __name__ == "__main__":
    asyncio.run(app.run())
```

Выполните `python bot.py`, откройте личный чат с ботом и отправьте `/start`. В этом примере бот получает обновления через long polling. При переходе к polling GoyGram снимает существующий webhook с `drop_pending_updates=False`. Не запускайте два poller с одним токеном.

## Webhook вместо polling

Замените создание клиента на следующий блок, оставив обработчик и `run()`:

```python
app = GoyGram(
    bot_token=os.environ["TELEGRAM_BOT_TOKEN"],
    webhook_url="https://bot.example.com/telegram/webhook",
    webhook_host="127.0.0.1",
    webhook_port=8080,
    webhook_path="/telegram/webhook",
    webhook_secret_token=os.environ["TELEGRAM_WEBHOOK_SECRET"],
)
```

Настройте HTTPS в обратном прокси и передавайте запросы к нужному пути на `127.0.0.1:8080`. GoyGram регистрирует адрес и проверяет секретный заголовок от Telegram. В этом режиме polling не запускается. В 0.8.41 при остановке локальный сервер закрывается, но **регистрация webhook остаётся**. Если её нужно удалить при остановке, задайте `webhook_delete_on_close=True`.

Дальше: [как писать обработчики](/ru/docs/Writing-Code) и [как вызывать методы Bot API](/ru/docs/Bot-API-Calls).
