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
| `human_size(n)`, `human_duration(seconds)` | Короткое представление размера и длительности. |
| `progress_bar(done, total, width)` | Полоса фиксированной ширины с ограниченным заполнением. |
| `json_dumps(obj)`, `b64e(data)`, `b64d(value)` | Unicode JSON и стандартный Base64 с дополнением или без него. Base64 не шифрует данные. |
| `code_block(text, lang)`, `plural_ru(n, one, few, many)` | Блок кода и выбор формы русского существительного. |
| `rand_id()` | Случайный идентификатор. |

Для файлов смотрите [медиа](/ru/docs/Files-and-Media). [Rich-сообщения](/ru/docs/Rich-API) — отдельный формат Telegram.
