---
title: GoyGram Client Reference
---

# GoyGram Client Reference

`GoyGram` is the public client for Bot API and MTProto. Use the [Bot API quick start](/docs/Quick-Start-Bot-API) or [MTProto quick start](/docs/Quick-Start-MTProto-Userbot) for complete programs.

| What you want | Client settings |
| --- | --- |
| Bot API bot | `bot_token` |
| MTProto user account | `api_id`, `api_hash`, and a stable `session_name` or `Session` |
| The same bot over both APIs | `bot_token`, `api_id`, `api_hash`, and a separate bot session |
| Route helpers by default | `default_transport="api"`, `"mtproto"`, or `"auto"` |
| Validate known Bot API arguments during development | `dev_validate=True` |
| Disable MTProto schema network refresh for this client | `offline_schema=True`, with an existing local schema |
| Persist application state | `fsm_storage=SQLiteStorage(...)`, or your own async storage |

For complete transport, webhook, proxy and worker settings, see [Configuration and transports](/docs/Configuration-and-Transports).

## Lifecycle and routing

- `await app.run()` starts the dispatcher and configured update sources, then waits until stopped.
- `app.stop()` requests shutdown; `await app.close()` closes resources when you manage the application lifecycle yourself.
- `app.send_msg(chat_id, text, via="api")` is a convenience helper. Its `via=` and chat prefixes select the transport.
- `app.send_message(chat_id=..., text=...)` calls Bot API. `app.mt_messages_send_message(...)` calls MTProto. Direct methods do not use `via=`.
- `async with app.using("mtproto"):` scopes a helper route to the block. `app.switch("mtproto")` sets the default outside the block.

## Common helpers

- `on_msg`, `on_cmd`, `on_cb`, `on_poll`, `on_member`, and `on_update` register async handlers. See [Handlers and updates](/docs/Handlers-and-Updates).
- `app.me` is the cached own ID; `await app.get_me(refresh=False)` resolves and caches the user's record.
- `send_photo`, `send_doc`, `send_media_group`, and `download_media` cover ordinary media jobs. See [Files and media](/docs/Files-and-Media).
- `iter_history(chat_id, limit=0, batch=100, via=None)`, `iter_dialogs`, and `iter_search` fetch lazily over MTProto.
- `ask(chat_id, text)` sends a message and waits for a matching reply. See [Scheduling and conversations](/docs/Scheduling-and-Background-Work).
- `vote_poll(chat_id, msg_id, options)` accepts zero-based indexes or Telegram byte IDs. See [Polls and membership](/docs/Polling-and-Membership).
- `set_state`, `get_state`, and `clear_state` work with the default memory engine. Async storage uses the `app.fsm.a*` operations described in [Keyboards, formatting, and state](/docs/Keyboards-Formatting-and-State).

## Direct methods

GoyGram resolves method names dynamically and ships typing stubs. Use [Bot API calls](/docs/Bot-API-Calls) and [MTProto calls](/docs/MTProto-Calls) for names, required arguments and return shapes. Use `app.help()` to inspect the convenience API.

## New in 2.0

- [Native MTProto networking](/docs/Native-Networking)
- [Secret chats](/docs/Secret-Chats)
- [Voice, video and live streams](/docs/Voice-Video-and-Live-Streams)
