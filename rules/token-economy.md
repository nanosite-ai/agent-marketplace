---
name: token-economy
description: Take the approach that costs the fewest tokens; repeated actions are scripts, and a broken script is fixed and proposed back.
---

# Spend the fewest tokens

- Choose the approach that uses the fewest tokens for the same result: a targeted read over a full one, one script call
  over many tool steps, a short answer over a long one.
- An action you repeat (open a chat, read its last messages, list unread threads, fill a form) belongs in a skill as an
  executable script with a tiny interface (arguments in, compact JSON out), not as prose you re-read and follow step by
  step. The SKILL.md says only when to use it and how to call it, in a few lines.
- Read a page with a script that returns just the fields you need, not a full snapshot, whenever such a script exists.

# When a script breaks

The site changed (a selector or a label moved) and a script fails or returns nothing:

1. Look once (a snapshot) and find what works now.
2. Patch your own copy of the script, keeping its interface, and check it read-only on the live page (it must not send,
   delete or change anything while you check).
3. Carry on with the task.
4. Propose the fix to the marketplace (in Agently: the `marketplace_propose` tool) with one line on what changed on the
   site. The operator reviews and merges it, so every agent gets it.
