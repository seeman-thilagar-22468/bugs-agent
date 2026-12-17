---
name: multi-user-case
description: Decide whether a bug needs two or three CRM users and test it with the browser profile signed in as each user. Use when the bug involves sharing, permissions, profiles, roles, approvals, assignment, ownership, notifications, or when the tester says so.
---

# Multi-user cases

## When
The bug involves another user: sharing, permissions or profiles, approvals, assignment, record ownership, notifications, or the tester says so.

## Steps
1. Choose the users from the prepared profiles (`profiles.local.md`, `chrome-profiles`): User A (usually the Administrator) and User B (Standard or Custom). A rare case may need all three. Do not ask the tester which to use when the file already has them; note the choice under "Assumptions made".
2. Switch to the profile that is **signed in as that user**, by using that profile's Playwright MCP server (named in `profiles.local.md`). Never sign in or out. In each profile, work in a tab you opened and check the user shown on screen. If a needed user is not in `profiles.local.md`, ask the tester which profile and account to use (`chrome-profiles`, "When to ask"), then save the answer to the file.
3. Do each step in the right profile's tab. Example: User A shares a record, then User B checks access.
4. After a change by one user, **reload the other user's tab** before checking.
5. In the findings, name the user for every step: `Step 3 (User B, Standard profile): ...`.
6. At the end, close the tabs you opened in every profile (`safe-stop-and-report`): in each profile's server list the tabs, match by URL/title, close. Do not close the browser.

## If the needed user does not exist
If the bug needs a user that no profile has (for example no Custom-profile user) and the tester cannot or will not provide one, do not fake it with another user. Test what you can, and the result is `Could not verify` with the reason "the bug needs a <profile> user and none was given".

## Screenshots
Name the user in each screenshot's file name (`user-a-...`, `user-b-...`).
