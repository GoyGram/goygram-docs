---
title: Голосовые звонки, видео и трансляции
---

# Голосовые звонки, видео и трансляции

В 2.0 пользовательская сессия **MTProto** может работать с личными аудио- и видеозвонками, групповыми звонками и RTMP. Библиотека принимает уже закодированные кадры: она не захватывает микрофон, камеру или экран, не перекодирует файлы и не воспроизводит звук на колонках. Локальные тесты не гарантируют совместимость с каждым клиентом Telegram.

## Личный звонок

```python
async def play_voice_clip(app, user, path):
    call = await app.start_call(user)
    try:
        await call.wait_ready(timeout=15.0)
        return await call.play_ogg_opus(path)
    finally:
        await call.discard()
```

Для видео используйте `start_call(user, video=True)`. Возвращённый `Call` ещё не означает, что медиаканал готов. Входящий запрос приходит в `@app.on_call_request` с полями `call_id`, `peer_id` и `video`. После согласия вызовите `await app.accept_call(call_id, video=...)`, затем `await call.wait_ready()`. `@app.on_call_update` сообщает об изменениях состояния и сигналинга. `await call.discard(reason="hangup", duration=0)` завершает звонок; `await app.discard_call(call_id, ...)` делает то же по ID. `call.close()` останавливает локальные медиа, но не завершает звонок на сервере.

## Передача и приём кадров

| Вызов | Формат |
| --- | --- |
| `send_opus(frame, timestamp=None, marker=False)` | Один кадр Opus; шаг по умолчанию — 960 отсчётов (20 мс при 48 кГц). |
| `send_h264(annex_b, timestamp=None)` | Закодированный блок H.264 в Annex B. |
| `send_vp8(frame, timestamp=None)`, `send_vp9(frame, timestamp=None)` | Один видеокадр. Шаг по умолчанию — 3000 отсчётов (30 кадров/с при 90 кГц). |
| `await play_ogg_opus(source, frame_ms=20, realtime=True)` | Путь или байты Ogg/Opus; укажите длительность кадра источника. |
| `await play_ivf(source, fps=30.0, realtime=True)` | Путь или байты IVF с VP8/VP9; укажите частоту кадров источника. |
| `iter_frames()`, `iter_audio()`, `iter_video()` | Асинхронный приём. Общий и видеоитератор дают `(codec, ssrc, timestamp, payload)`; аудиоитератор — без `codec`. Один общий итератор подходит для одновременного приёма звука и видео. |
| `request_keyframe(media_ssrc)`, `stats()` | Запросить ключевой кадр и прочитать счётчики медиасессии. |

RTP-метки — это отсчёты медиачасов, не миллисекунды. Для другого темпа передавайте свои метки. При воспроизведении оставьте `realtime=True`. Для большинства приложений не нужны низкоуровневые `Call.send_signaling(payload)` и `Call.recv_signaling(timeout=None)`.

## Групповой звонок

```python
async def play_in_group(app, chat_id, path):
    session = await app.join_group_call(chat_id, mute=False, video=False)
    try:
        await session.wait_ready()
        return await session.play_ogg_opus(path)
    finally:
        await session.leave()
```

- `await app.create_group_call(chat_id, title=None, rtmp_stream=False)` создаёт звонок при наличии прав, но не подключает медиа. `join_group_call(chat_id, mute=False, video=False, join_as=None, invite_hash=None)` подключает выбранную учётную запись; дождитесь `wait_ready()`.
- `session.leave()` — выйти самому; `session.discard()` — завершить звонок для всех при наличии прав. На клиенте этим операциям соответствуют `leave_group_call` и `discard_group_call`.
- `@app.on_group_call_update` и `@app.on_group_call_participant` обрабатывают состояние звонка и участников. Событие может относиться к звонку, к которому приложение не подключено; тогда объекта `group_call` может не быть.
- `join_presentation(params=None)` и `leave_presentation()` управляют сигналингом демонстрации; захват и кодирование экрана остаются на стороне приложения.
- `enable_e2e(group_secret)` и `apply_chain_block(sub_chain_id, block_bytes)` работают с предоставленным приложением материалом для группового шифрования. Это не гарантия E2EE для любого группового звонка или RTMP.

## RTMP и сегменты трансляции

Для публикации нужен RTMP-звонок и права в канале или группе. `await app.start_rtmp_stream(chat_id, width=1280, height=720, fps=30.0, audio_rate=48000)` получает адрес и ключ и отправляет метаданные. Ключ держите в секрете.

```python
async def publish_video(app, chat_id, sps, pps, frames):
    stream = await app.start_rtmp_stream(chat_id)
    try:
        await stream.send_h264_config(sps, pps)
        async for timestamp_ms, is_keyframe, annex_b in frames:
            await stream.send_h264_frame(timestamp_ms, is_keyframe, annex_b)
    finally:
        await stream.close()
```

Для аудио передайте AudioSpecificConfig в `send_aac_config(config)`, затем отправляйте кадры через `send_aac_frame(timestamp_ms, data)`. RTMP использует миллисекунды. `app.iter_live_stream(chat_id, channel=1, scale=0)` возвращает асинхронный итератор пар `(timestamp_ms, data)` с байтами сегментов Telegram, а не с декодированными кадрами. При `scale=0` используется масштаб, сообщённый сервером. Если сервер не отдаёт байты, чтение может завершиться.
