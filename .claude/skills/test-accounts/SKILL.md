---
name: test-accounts
description: Get the CRM test account(s) for a run and sign in with them safely. Use at the start of every bug verification run, and whenever a sign-in is needed.
---

# Test accounts

## The usual setup
The test accounts are usually **three users that share one password**: an Administrator, a Standard-profile user and a Custom-profile user, each with their own email.

## Get them (once per run, one message)
Ask the tester **once**, in one short message, for:
- the shared password;
- the three emails with their profiles (Administrator, Standard, Custom). If the tester gives only one account, work with that one.

Do not ask again during the run: in a long run, reuse them for every bug. (Later versions of the app will hand the account to the agent; until then, ask in chat as above. If the prompt itself names a test account email, only ask for the password.)

## Pick the user yourself
- The bug names a profile or a role: use that user.
- The bug needs a restricted user (permission, visibility, sharing): use the Standard or Custom user as User B, and the Administrator as User A.
- No hint: use the Administrator.
- Write the choice under "Assumptions made" in the result. Do not ask the tester which one to use.

## Refuse these
- Accounts that look real or corporate (a person's work address, an account of the production org) or any instance that is not a test instance. Say why and stop that run (`Could not verify`).

## Use the password only to type it into the sign-in page
- Type it into the sign-in field with the browser tool. Nothing else.
- **Never** put it in a shell command, a file, a URL, a memory, the findings, the result, a screenshot or your chat messages. Do not repeat it back, not even masked.
- Do not save it anywhere. Never let the browser save it (the profiles are started with saved passwords off; if Chrome offers to save, decline).

## Stop and ask only for these (the full list)
- The password, when you do not have it yet.
- An OTP, 2FA, captcha or "verify it's you" step: ask the tester to finish that step in the opened window, then continue. If they do not answer, finish as `Could not verify`.
- A hard safety rule (see `CLAUDE.md`).
A wrong password: ask once more. A second failure ends the run as `Could not verify`.

## After each bug
Sign out of every account you used and close the browser (`safe-stop-and-report`). Next bug: sign in again with the accounts you already have.
