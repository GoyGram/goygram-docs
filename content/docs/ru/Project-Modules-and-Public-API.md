---
title: Модули и публичный API
---

# Модули и публичный API

Начните с `from goygram import GoyGram, Session, StopPropagation`. Дополнительные модули подключайте, только если они нужны вашему приложению.

| Модуль | За что отвечает | Где начать |
| --- | --- | --- |
| `GoyGram` и `goygram.client` | Настройка клиента, запуск и остановка, обработчики и выбор транспорта. | [Примеры кода](/ru/docs/Writing-Code), [справочник клиента](/ru/docs/GoyGram-Client-Reference) |
| `goygram.filters` | Фильтры обновлений, команды и выражения с `F`. | [Фильтры](/ru/docs/Filters) |
| `goygram.types.obj` | События с нормализованными полями и методами вроде `reply`. | [Объекты событий](/ru/docs/Event-Objects) |
| `goygram.types.kbd` | Inline- и reply-клавиатуры. Обычно достаточно `app.ikb()` или `app.rkb()`. | [Клавиатуры](/ru/docs/Keyboards-Formatting-and-State) |
| `goygram.sugar` | Форматирование для Telegram, сущности HTML/Markdown и разбиение текста. | [Sugar API](/ru/docs/Sugar-API) |
| `goygram.rich` | Сборка Rich-сообщений Telegram, отдельно от обычных entities и reply-клавиатур. | [Rich API](/ru/docs/Rich-API) |
| `goygram.core.fsm` | Состояние на пару «чат, пользователь» и протокол `AsyncStorage`. | [Хранилище и экраны](/ru/docs/Storage-and-Interactive-Flows) |
| `goygram.storage` | Постоянное SQLite-хранилище приложения. Открывает и закрывает его ваш код. | [Хранилище и экраны](/ru/docs/Storage-and-Interactive-Flows) |
| `goygram.ui` | Экраны, кнопки и интерактивные окна поверх хранилища. Входит в тот же пакет. | [Хранилище и экраны](/ru/docs/Storage-and-Interactive-Flows) |
| `goygram.session` | Сессия MTProto, работа с vault, зашифрованный импорт и экспорт. | [Сессии](/ru/docs/Sessions-and-Authentication) |
| `goygram.errors` | Ошибки Bot API, RPC, соединения и остановка цепочки обработчиков. | [Ошибки](/ru/docs/Errors-Logging-and-Troubleshooting) |
| `goygram.telegram` и `client.pyi` | Типы известных методов и конструкторов, имена в snake_case и поддерживаемые camelCase-псевдонимы. Ответы остаются обычными значениями Python. | [Имена методов и типизация](/ru/docs/Method-Names-and-Typing) |

## Что находится под клиентом

Bot API использует HTTPS, polling и webhooks. MTProto ведёт авторизованное соединение и разбирает запросы по TL-схеме. Оба транспорта передают события диспетчеру, который запускает middleware и обработчики. Скомпилированное расширение выполняет TL-кодирование, криптографию и часть парсеров.

Для приложений стабильнее публичный клиент и документированные расширения. Не меняйте поля `app.core` и транспорта ради обычной задачи. `offline_schema=True` отключает обновление схемы для этого клиента, но не сетевое подключение к Telegram.

См. [Архитектуру](/ru/docs/Architecture-and-Runtime-Behavior) и [настройку транспортов](/ru/docs/Configuration-and-Transports).

## Где искать код в main

Эта карта описывает исходники, а не новые публичные импорты. У установленной старой версии файл может называться иначе.

| Раздел | Что внутри |
| --- | --- |
| `goygram.client` и `_client_core.py` | Публичная точка входа, инициализация, общие данные и жизненный цикл клиента. |
| `_client_parts/chats.py` и `moderation.py` | Чаты, собеседники, ссылки-приглашения, участники и модерация. |
| `_client_parts/conversations.py` | Запрос ответа, ожидание события и помощники для диалогов. |
| `_client_parts/messages.py` и `message_content.py` | Отправка, редактирование и удаление сообщений, сборка параметров. |
| `_client_parts/polls.py` и `stories.py` | Опросы и истории. |
| `_client_parts/history.py` | Диалоги, история, итераторы и поиск. |
| `goygram.security` и `_security/vault.py` | Помощники для сессий и зашифрованное хранение. |
| `_security/login_cli.py`, `login_rpc.py`, `login_qr.py`, `login_mt.py` | Терминальные подсказки, запросы входа, QR и координация авторизации MTProto. |
| `goygram.filters` | Публичный путь импорта фильтров; разбор выражений и предикаты остаются деталями реализации. |

## Что нового в 2.0

Публичный клиент предоставляет [секретные чаты](/ru/docs/Secret-Chats) и [медиасессии](/ru/docs/Voice-Video-and-Live-Streams). Модули `goygram.secret` и `goygram.calls` реализуют их менеджеры; `goygram.ext` — низкоуровневое расширение, не основной API приложения.
