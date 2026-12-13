---
title: Sugar API
---

# Sugar API

`goygram.sugar` содержит форматирование и небольшие функции для работы с текстом. Он не управляет входом в аккаунт и не выбирает транспорт.

## HTML

Обычный текст и значения атрибутов экранируются. Готовые результаты хелперов можно вкладывать друг в друга:

```python
from goygram.sugar import html

body = html.join(
    html.b("Заказ <1>"),
    html.i(html.link("Документация", "https://goygram.github.io/")),
    html.quote("Дополнительная информация", expandable=True),
    sep="\n",
)
await app.send_msg(chat_id, body, parse_mode="HTML")
```

Есть `b`/`bold`, `i`/`italic`, `u`, `s`/`strike`, `code`, `pre`, `link`, `mention`, `spoiler`, `quote` и `emoji`. Для обычного текста есть `html.text` (или `html.escape`). Готовую доверенную разметку можно явно отметить через `html.raw`. Не передавайте туда пользовательский HTML. После обычного `+` или f-строки получается простая строка; используйте прямое вложение или `html.join`, чтобы сохранить разметку при следующем форматировании.

## Entities и Markdown

`html_to_entities` и `md_to_entities` возвращают пару «обычный текст, entities». Смещения и длины считаются в единицах UTF-16. Markdown-парсер поддерживает базовое форматирование, код и ссылки со сбалансированными скобками. Это не полный CommonMark. Для обычного текста внутри Bot API MarkdownV2 используйте `md_escape`.

```python
from goygram.sugar import html_to_entities, md_to_entities, parse_entities_html

plain, entities = html_to_entities("<b>Привет</b> 👋")
html_body = parse_entities_html(plain, entities)
other_plain, other_entities = md_to_entities("[API](https://example.org/a(b))")
```

## Утилиты

| Функция | Назначение |
| --- | --- |
| `split_html_text(markup, limit)` | Делит видимый HTML-текст по UTF-16, сохраняя баланс тегов. |
| `chunk_text(text, size)` | Делит обычный текст по количеству символов Python и сохраняет пробелы. |
| `b64e(data)`, `b64d(value)` | Стандартный Base64 с дополнением или без него. Base64 не шифрует данные. |
| `rand_id()` | Случайный идентификатор. |

Для файлов смотрите [медиа](/ru/docs/Files-and-Media). [Rich-сообщения](/ru/docs/Rich-API) — отдельный формат Telegram.

## Что нового в 2.0

В 2.0 HTML преобразуется в сущности нативным парсером. У `chunk_text(text, size)` два аргумента; для разбиения HTML с сохранением разметки используйте `split_html_text`.

```python
from goygram.sugar import html_to_entities

text, entities = html_to_entities("👋 <b>OK</b>")
assert text == "👋 OK"
assert entities[0]["offset"] == 3
assert entities[0]["length"] == 2
```
