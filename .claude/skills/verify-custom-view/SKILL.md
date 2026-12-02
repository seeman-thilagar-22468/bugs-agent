---
name: verify-custom-view
description: Mode B. Verify the Waiting bugs of a custom view from the Bugs Verification app, one by one, and report a summary table. Use when the tester runs /verify-view with a view name or id.
---

# Verify a custom view (Mode B)

Input: a **view name** (exact, any case) or a **view id**, and optionally a maximum number of bugs (default 10).
The app address is in `app.json` (`apiBase`). The agent key is the environment variable `BUGS_AGENT_KEY`.

## 0. Check the key (never print it)
- Run `test -n "$BUGS_AGENT_KEY" && echo set || echo missing`. If `missing`: tell the tester to create a key on the app's **Agent** page, save it as `BUGS_AGENT_KEY` (README), restart Claude Code, and stop. This is one of the few reasons to stop.
- Check it works: `curl -sS "<apiBase>/agent/ping" -H "X-Agent-Key: $BUGS_AGENT_KEY"` must answer `{"ok":true,...}`. A 401 means the key is wrong, expired or revoked: tell the tester to use **Replace** on the app's Agent page (it gives a new key and stops the old one), update `BUGS_AGENT_KEY`, restart Claude Code, and stop.
- Never write the key in a file, the findings, the result or the chat. Always send it as `-H "X-Agent-Key: $BUGS_AGENT_KEY"` so the shell fills it in.

## 1. Get the queue
`curl -sS "<apiBase>/agent/queue?view=<url-encoded name or id>" -H "X-Agent-Key: $BUGS_AGENT_KEY"`
- Answer: `{ view, total, bugs: [{ id, bugId, subject, workItem, featureInstance }] }`, oldest first, at most 20.
- 404 "View not found": say so and stop. 400 about several shared views: ask for the view id (one question). Empty queue: say "no Waiting bugs in this view" and stop.
- Tell the tester in one line: which view, and how many bugs you will do (the smaller of `total`, the maximum asked, default 10).

## 2. Accounts and knowledge, once
Follow `test-accounts` once for the whole run. Reuse the accounts for every bug. Run `knowledge-base` step A once (pull the team's latest notes).

## 3. For each bug in order
1. **Claim:** `curl -sS -X POST "<apiBase>/agent/claim?id=<id>" -H "X-Agent-Key: $BUGS_AGENT_KEY"` returns `{ bug, prompt }`.
   - 409 (not Waiting any more): someone else took it. Skip it and go on.
   - From now on the bug is In progress. **You must end it with a result** (even `Could not verify`) so it does not stay In progress.
2. **Verify:** (read the matching knowledge pages first, `knowledge-base` step B) treat the returned `prompt` exactly as if the tester had pasted it into `/verify`: follow `verify-one-bug` (it uses `chrome-test-profile`, `multi-user-case` and `safe-stop-and-report`), and send the result to the address in that prompt.
3. **Learn and publish after every bug** (`knowledge-base` steps C and D), then **close down:** leave the test configuration in place, sign out, close the browser (`safe-stop-and-report`). The next bug starts with a clean window.
4. Write one line for the summary: bug id, result, number of screenshots, "sent" or "NOT sent", and a short reason.

## 4. Stop early when
- the tester says stop;
- a hard safety rule triggers (see `CLAUDE.md`);
- sign-in fails twice in a row, or Chrome cannot start (an environment problem, not the bug's fault): stop the run, do not burn through the queue. A bug already claimed gets its `Could not verify` result first.

## 5. Final summary
A table, nothing more:

| Bug | Result | Screenshots | Sent | Note |
|---|---|---|---|---|

Then: how many were not done (and still Waiting), and everything the agent left in the test instance (rules, records, settings it created). Never include the key, passwords or the result keys.
