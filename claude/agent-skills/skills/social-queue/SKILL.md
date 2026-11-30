---
name: social-queue
description: Talk to the nanosite.ai Social Command Center queue from its logged-in tab with one page-script call - lease approved posts, heartbeat, report, status, metrics - instead of hand-written fetch code.
---

# Social queue

Run these in a tab on the queue's origin (`https://nanosite.ai`) where the browser is logged in as an admin. The
httpOnly session cookie goes along by itself: no token is read, stored or seen.

| Script | Arguments | Returns |
|---|---|---|
| `scripts/call.js` | `{ "op": "lease", "body": { "agentId", "platforms": ["x"], "max": 3 } }` | `{ ok, status, ... }`; for `lease`, `jobs` trimmed to what posting needs |
| `scripts/call.js` | `{ "op": "report", "body": { "leaseId", "agentId", "ok": true, "externalUrl" } }` | `{ ok, status }` |
| `scripts/call.js` | `{ "op": "friendly-accounts?platform=x" }` (no body = GET) | the queue's answer |
| `scripts/media.js` | `{ "url": "<job media url>" }` | `{ ok, type, base64 }` |

`op` is any agent endpoint: `lease`, `heartbeat`, `report`, `status`, `metrics-due`, `metrics`, `friendly-accounts`.
A lease ends after about 2 minutes: prepare the composer first, lease, publish, then report at once. Never leave a
lease unreported; a target that already has an `externalUrl` is reported, never posted again.

In Agently, run one with `skill_script` (skill `social-queue`, script `call.js`, args as above). Elsewhere, pass the
file's content as the function of a page-evaluate call with the arguments.
