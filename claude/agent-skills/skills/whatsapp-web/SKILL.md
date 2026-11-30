---
name: whatsapp-web
description: Read WhatsApp Web quickly with page scripts - the open chat's last messages and the chats with unread messages - instead of full page snapshots.
---

# WhatsApp Web

Page scripts for web.whatsapp.com. Each one runs in the open WhatsApp page and returns compact JSON. None of them sends,
deletes or changes anything.

| Script | Arguments | Returns |
|---|---|---|
| `scripts/read-chat.js` | `{ "last": 10 }` | `{ chat, messages: [{ dir: "in"\|"out", text }] }` for the open chat |
| `scripts/unread.js` | `{}` | `[{ chat, unread }]` from the chat list |

In Agently, run one with `skill_script` (skill `whatsapp-web`, script `read-chat.js`, args as above). Elsewhere, pass
the file's content as the function of a page-evaluate call with the arguments.

To open a chat, search for it in the chat list and click the result; then `read-chat.js`. Sending stays a typed message
plus Enter, which asks the operator.
