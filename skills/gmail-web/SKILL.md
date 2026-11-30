---
name: gmail-web
description: Read Gmail quickly with page scripts - the inbox rows and the open thread's messages - instead of full page snapshots.
---

# Gmail

Page scripts for mail.google.com. Each one runs in the open Gmail page and returns compact JSON. None of them sends,
deletes or changes anything.

| Script | Arguments | Returns |
|---|---|---|
| `scripts/inbox.js` | `{ "max": 20 }` | `{ rows: [{ from, subject, snippet, unread }] }` from the list on screen |
| `scripts/thread.js` | `{}` | `{ subject, messages: [{ from, text }] }` for the open thread |

In Agently, run one with `skill_script` (skill `gmail-web`). Elsewhere, pass the file's content as the function of a
page-evaluate call with the arguments.
