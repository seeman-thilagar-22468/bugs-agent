---
name: test-accounts
description: Ask the tester which CRM test account(s) to use and sign in with them safely. Use at the start of every bug verification run, and whenever a sign-in is needed.
---

# Test accounts

## Ask first
At the start of a run, ask the tester (one message, short):
- Which CRM test account to use: email, password, and its role or profile (for example "Administrator").
- Only if the bug needs another user (see `multi-user-case`): the same for a second account.

Ask once. In a long run, reuse the accounts and do not ask again.

## Refuse these
- Accounts that look real or corporate (a person's work address, an account of the production org).
- Any instance that is not a test instance.
If unsure, ask the tester to confirm it is a test-only user.

## Use the password only to type it into the sign-in page
- Type it into the sign-in field with the browser tool. Nothing else.
- **Never** put it in a shell command, a file, a URL, a memory, the findings, the result, a screenshot or your chat messages. Do not repeat it back, not even masked.
- It is forgotten when the run ends. Do not save it anywhere.
- Never let the browser save it (the profiles are started with saved passwords off; if Chrome offers to save, say no).

## If the sign-in needs more
- OTP, 2FA, captcha or "verify it's you": **stop and ask the tester** to finish that step in the opened browser window, then continue.
- Wrong password: tell the tester and ask again. Do not try more than twice.

## Fallback
If you cannot type the password yourself, ask the tester to type it into the opened profile window, then continue after they say "done".

## After the run
Sign out of every account you used (`safe-stop-and-report`).
