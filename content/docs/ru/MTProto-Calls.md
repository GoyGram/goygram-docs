---
title: "Вызовы MTProto"
---

# Вызовы MTProto

Для частых операций проще пользоваться готовыми помощниками. Этот пример рассчитан на пользовательский аккаунт:

```python
await app.send_msg("me", "Привет из Избранного", via="mtproto")

async for message in app.iter_history("me", limit=10, via="mtproto"):
    print(message.get("id"))
```

Для прямого вызова из схемы Telegram используйте префикс `mt_` и реальные аргументы метода:

```python
reply = await app.mt_messages_get_history(
    peer={"_": "inputPeerSelf"},
    offset_id=0,
    offset_date=0,
    add_offset=0,
    limit=10,
    max_id=0,
    min_id=0,
    hash=0,
)
```

У `mt_messages_get_history` и `mt_messages_getHistory` одинаковые подсказки типов. В стабах MTProto-методы сгруппированы по пространствам имён TL. Если имя вычисляется или метода ещё нет в стабах, используйте `mt_req("namespace.method", **fields)` с общей сигнатурой. См. [имена методов и типизацию](/ru/docs/Method-Names-and-Typing). Прямые методы `mt_...` всегда используют MTProto и не принимают `via=`.

## Конструкторы и результаты

TL-объект обычно представляет собой словарь с именем конструктора в `_`, например `{"_": "inputPeerSelf"}`. Для некоторых методов `messages.*` GoyGram также может сам разрешить username или ID в параметре `peer`. Не подставляйте выдуманные access hash: используйте собеседника, известного текущему аккаунту.

Ответ MTProto может быть обёрнут в `ok` и `result`. Внутри находятся обычные словари и списки; используйте `_`, чтобы различать варианты ответа. Новые слои Telegram могут добавлять поля.

## Файлы и восстановление

Для обычных загрузок смотрите [файлы и медиа](/ru/docs/Files-and-Media). Низкоуровневый `app.core.mt.send_container(calls)` уместен, если вашей интеграции действительно нужно управлять пакетом вызовов.

GoyGram хранит курсоры обновлений и при обнаружении пропуска запрашивает разницу. Читателем соединения управляет `app.run()`: не запускайте второй цикл чтения. Параметр `retry=` ограничивает число повторов для поддерживаемых ошибок, включая flood wait.

## Сессия экспорта Takeout

Передайте `takeout_id`, чтобы выполнить запрос внутри открытой сессии Takeout. Это настройка GoyGram, а не поле сгенерированной сигнатуры Telegram. Закрывайте сессию и при ошибке:

```python
takeout = await app.start_takeout(files=True)
takeout_id = takeout["result"]["id"]
try:
    privacy = await app.mt_account_get_privacy(
        takeout_id=takeout_id,
        key={"_": "inputPrivacyKeyStatusTimestamp"},
    )
finally:
    await app.finish_takeout(takeout_id, success=False)
```

Здесь `success=False` закрывает пробную сессию без отметки об успешном экспорте.

## Что нового в 2.0

Личные звонки, групповые звонки и RTMP описаны в [руководстве по звонкам и трансляциям](/ru/docs/Voice-Video-and-Live-Streams). На этой странице речь о вызовах RPC.
