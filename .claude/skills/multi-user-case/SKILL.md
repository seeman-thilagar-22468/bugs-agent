---
name: multi-user-case
description: Decide whether a bug needs two or more CRM users and test it with one browser profile per user side by side. Use when the bug involves sharing, permissions, profiles, roles, approvals, assignment, ownership, notifications, or when the tester says so.
---

# Multi-user cases

## When
The bug involves another user: sharing, permissions or profiles, approvals, assignment, record ownership, notifications, or the tester says so.

## Steps
1. Ask the tester for a **second test account** (and a third if needed) with its role or profile (`test-accounts` rules apply).
2. **User A = `qa-agent-1`, User B = `qa-agent-2`.** Sign each in with `chrome-test-profile` and check the user shown on screen in each window.
3. Do each step in the right window. Example: User A shares a record, then User B checks access.
4. After a change by one user, **reload the other user's window** before checking.
5. In the findings, name the user for every step: `Step 3 (User B, Standard profile): ...`.
6. At the end, sign out of every profile used.

## If no second user is given
Do not fake the second user with the same account. The result is `Could not verify`, with the reason "the bug needs a second user and none was given".

## Screenshots
Name the user in each screenshot's file name (`user-a-...`, `user-b-...`).
