---
title: Хранилище и интерактивные экраны
---

# Хранилище и интерактивные экраны

FSM хранит состояние приложения, а vault хранит авторизацию Telegram. Это разные файлы и разные задачи. Если состояние не нужно после перезапуска, подходит обычная память. Для продолжения диалога после рестарта подключите постоянное хранилище.

## Состояние для чата и пользователя

Ключ состояния — `(chat_id, user_id)`. Имя можно хранить как строку или член `StrEnum`. При работе с SQLite передавайте небольшие JSON-совместимые данные без секретов.

```python
from enum import StrEnum
from goygram import filters

class Signup(StrEnum):
    NAME = "signup:name"

@app.on_cmd("register")
async def register(msg):
    await app.fsm.aset(msg.chat_id, msg.from_id, Signup.NAME, ttl=300)
    await msg.reply("Как к вам обращаться?")

@app.on_msg(filt=filters.text & ~filters.is_command() & filters.state(Signup.NAME))
async def save_name(msg):
    await app.fsm.aclear(msg.chat_id, msg.from_id)
    await msg.reply("Спасибо!")
```

В примере предполагается обычное сообщение с ID чата и отправителя. Для иных обновлений сначала проверяйте наличие этих полей. Методы `aset`, `aget`, `aget_data`, `aupdate_data` и `aclear` работают с асинхронным хранилищем. Синхронные сокращения с ним не смешивают.

## SQLite

```python
import os
from goygram import GoyGram
from goygram.storage import SQLiteStorage

async def main():
    async with SQLiteStorage("state.sqlite3") as storage:
        app = GoyGram(bot_token=os.environ["TELEGRAM_BOT_TOKEN"], fsm_storage=storage)
        await app.run()
```

Держите контекст хранилища открытым столько же, сколько живут обработчики. SQLite не шифрует эти данные как vault. Выбирайте закрытый каталог и не кладите в таблицы токены и ключи. Один локальный SQLite-файл не заменяет сервер хранилища для независимых машин.

## Окно с экранами

`Flow` связывает набор `Screen` с сообщением, навигацией и кнопками. Создайте поток и вызовите `bind()` один раз. Из обработчика откройте экран через `show`:

```python
from goygram.ui import Back, Flow, Screen, Toggle

flow = Flow(
    app, "settings",
    {
        "home": Screen("Настройки", links={"Уведомления": "notifications"}),
        "notifications": Screen(
            lambda data: "Включены" if data.get("alerts") else "Выключены",
            widgets=(Toggle("Переключить", "alerts"), Back()),
        ),
    },
    storage=storage,
).bind()

@app.on_cmd("settings")
async def settings(msg):
    await flow.show(msg.chat_id, msg.from_id, "home")
```

Есть также `Paginator` и `Select`, медиа-блоки `Photo`/`Document` и `TextInput` для ответа на запрос окна. Для восстановления оставьте те же имя потока, ID экранов, хранилище и транспорт. Данные окна имеют TTL; постоянные настройки приложения храните отдельно.

Если нужен свой backend, ориентируйтесь на `goygram.core.fsm.AsyncStorage` и проверяйте операции именно с вашей моделью параллельной работы.

### Свой backend

Если передаёте собственный backend в `fsm_storage`, реализуйте интерфейс `AsyncStorage` из `goygram.core.fsm`: `get`, `set`, `update_data`, `clear` и атомарный `merge_state`. Объединение имени состояния, полей и срока жизни должно происходить одной операцией. SQLite делает это транзакцией, в том числе для отдельных подключений. При реализации своего хранилища проверяйте параллельные обновления одного ключа.
