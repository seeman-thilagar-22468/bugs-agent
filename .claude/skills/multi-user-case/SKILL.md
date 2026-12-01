---
name: multi-user-case
description: Decide whether a bug needs two or three CRM users and test it with one browser profile per user side by side. Use when the bug involves sharing, permissions, profiles, roles, approvals, assignment, ownership, notifications, or when the tester says so.
---

# Multi-user cases

## When
The bug involves another user: sharing, permissions or profiles, approvals, assignment, record ownership, notifications, or the tester says so.

## Steps
1. Choose the users from the accounts you have (`test-accounts`): User A (usually the Administrator) and User B (Standard or Custom). A rare case may need all three. Do not ask the tester which to use; note the choice under "Assumptions made".
2. Start one profile per user (`node scripts/browser.js start 1`, `start 2`, `start 3`): **User A = `qa-agent-1`, User B = `qa-agent-2`, User C = `qa-agent-3`.** Sign each in (`chrome-test-profile`) and check the user shown on screen in each window.
3. Do each step in the right window. Example: User A shares a record, then User B checks access.
4. After a change by one user, **reload the other user's window** before checking.
5. In the findings, name the user for every step: `Step 3 (User B, Standard profile): ...`.
6. At the end, sign out and close every profile (`safe-stop-and-report`).

## If the needed user does not exist
If the bug needs a user the tester did not give (for example no Custom-profile user), do not fake it with another user. Test what you can, and the result is `Could not verify` with the reason "the bug needs a <profile> user and none was given".

## Screenshots
Name the user in each screenshot's file name (`user-a-...`, `user-b-...`).
