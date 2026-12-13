---
title: "Установка"
---

# Установка

GoyGram 2.0.0 требует **CPython 3.13 или новее**. Создайте виртуальное окружение и используйте его Python и для установки, и для запуска приложения.

```bash
python3.13 -m venv .venv
source .venv/bin/activate
python -m pip install goygram==2.0.0
python -c "from importlib.metadata import version; print(version('goygram'))"
```

В Windows активируйте окружение командой `.\.venv\Scripts\Activate.ps1` в PowerShell или запускайте `.\.venv\Scripts\python.exe` напрямую. Готовые сборки вашей платформы смотрите в [списке файлов на PyPI](https://pypi.org/project/goygram/2.0.0/#files). Тег стабильного ABI для этого релиза: `cp313-abi3`.

## Что поставить

- **Bot API:** достаточно обычной установки. Получите токен у [BotFather](https://t.me/BotFather).
- **MTProto:** получите API ID и хеш приложения на [my.telegram.org](https://my.telegram.org). Для расширенных подсказок при входе и отрисовки QR поставьте `python -m pip install "goygram[login]==2.0.0"`.

## Termux

Используйте сборку Python из Termux с поддержкой Android-тегов:

```bash
pkg update
pkg install python-pip
python -m pip install goygram==2.0.0
```

Для Android опубликованы сборки API 24 под ARM64 и x86-64. Наличие готовых сборок зависимостей зависит от окружения.

## Сборка из исходников

Если готовый wheel не подходит вашей платформе, понадобятся Rust и компилятор C:

```bash
git clone --branch v2.0.0 --depth 1 https://github.com/GoyGram/GoyGram.git
cd GoyGram
python -m pip install .
```

Не добавляйте токены, API-хеши, ключи хранилища или файлы сессий в репозиторий.

Дальше: [быстрый старт Bot API](/ru/docs/Quick-Start-Bot-API) или [быстрый старт MTProto](/ru/docs/Quick-Start-MTProto-Userbot).
