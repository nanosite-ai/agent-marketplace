---
name: cs-screen
description: NanoSite's customer-success screen, funnel and AI sessions on nanosite.ai - where owners, plans, drafts and journeys are, and how to log every interaction. Use before researching or logging an owner.
---

Use your own browser, logged in to nanosite.ai as the CS user. Never write or paste code into a browser tool.

# Reading
Run these cs-api scripts with skill_script (inputs in the cs-api SKILL.md): hot-queue.js (Buy/checkout leads), projects.js (CS list), owner.js (plan, contact, journey), ai-sessions.js, draft-link.js, site-check.js (is the draft a real site).
If none covers the read, use small targeted snapshots. Never snapshot the whole gallery. If you can't read it, report the blocker.

# Screen
/backoffice/customer-success. Filters: q, country, outreach (not_contacted, contacted, in_conversation, follow_up, lost, unreachable, paying, payment_failed, churned, converted, due), assignee, page. Add project=<id> to open the details dialog.
support@nanosite.ai is a non-admin CS user; work the unassigned queue. A last login by SSO is an org user: skip.

# Details dialog
Site view (draft, preview, live), Contact, Owner, Subscription, Domain. Open the draft link in the browser, matching the project name in its label.

# Logging
After EVERY interaction, fill the dialog's outreach form (Status, Next follow-up, Lost reason, Conversation summary) and add a timeline comment with Type and Channel. "Create offer link" makes the 30% offer (see the discount rule).

# Pages
/funnel, /acquisition, /stats under the screen; /ai-sessions (outcome left, usage_limit or error = stuck; 30 days of data).

# Signals
No project: ask what they want. Empty site or AI limit: help with the prompt. Built, unpublished: offer help publishing. DNS waiting: walk through records. Buy/checkout, no plan: offer help with payment. Trial ended: personal note.

# Screenshot
Real sites only: open the page in a new tab, wait 6 s, screenshot to screenshots/<projectId>-site.png, close the tab.
