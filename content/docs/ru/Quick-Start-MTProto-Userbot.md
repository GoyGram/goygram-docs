---
title: "Быстрый старт MTProto"
---

# Быстрый старт: MTProto-юзербот

[Установите GoyGram](/ru/docs/Installation), зарегистрируйте приложение на [my.telegram.org](https://my.telegram.org) и задайте `TELEGRAM_API_ID` и `TELEGRAM_API_HASH` в окружении.

```python
import asyncio
import os

from goygram import GoyGram, filters

app = GoyGram(
    api_id=int(os.environ["TELEGRAM_API_ID"]),
    api_hash=os.environ["TELEGRAM_API_HASH"],
    session_name="my_first_userbot",
)

@app.on_msg(filt=filters.command("ping") & filters.me)
async def ping(msg):
    await msg.reply("Pong!")

if __name__ == "__main__":
    asyncio.run(app.run())
```

Сохраните в `userbot.py` и выполните `python userbot.py`. При первом запуске подтвердите вход в своём терминале. Telegram может запросить код входа и пароль двухэтапной проверки. Затем отправьте `/ping` с этого аккаунта, например в «Избранное». Фильтр `filters.me` не даст другим пользователям вызвать ответ.

Файл `my_first_userbot.vault` понадобится при следующем запуске. Не делитесь им или ключом от него. При первом создании клиента GoyGram может загрузить TL-схему; режим без загрузки схемы описан в [конфигурации](/ru/docs/Configuration-and-Transports).

## Бот с токеном и MTProto

Передайте и токен бота, и API ID с хешем, если хотите использовать оба интерфейса для одного бота. При автоматическом выборе источника обновления бот-сессии идут через MTProto, а Bot API остаётся доступен для исходящих вызовов.

```python
app = GoyGram(
    bot_token=os.environ["TELEGRAM_BOT_TOKEN"],
    api_id=int(os.environ["TELEGRAM_API_ID"]),
    api_hash=os.environ["TELEGRAM_API_HASH"],
    session_name="my_bot",
    default_transport="mtproto",
)
```

У методов-помощников вроде `send_msg` маршрут можно явно выбрать через `via="api"` или `via="mtproto"`. Выбор маршрута не меняет права аккаунта.

Дальше: [сессии и вход](/ru/docs/Sessions-and-Authentication) и [вызовы MTProto](/ru/docs/MTProto-Calls).

## Что нового в 2.0

- [Сетевой движок MTProto](/ru/docs/Native-Networking)
- [Секретные чаты](/ru/docs/Secret-Chats)
- [Голосовые звонки, видео и трансляции](/ru/docs/Voice-Video-and-Live-Streams)
