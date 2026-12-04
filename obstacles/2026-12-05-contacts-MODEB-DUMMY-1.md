# MODEB-DUMMY-1 (Contacts, 2026-12-05, crm4auto)

## What blocked or slowed the run
- No `profiles.local.md` existed, so the browser profile was unknown.
- Two Chrome browsers were connected. Browser 1 was an admin with Contacts and Accounts. Browser 2 was a restricted user in another org whose menu had no Contacts or Accounts.
- A direct address for Contacts gave a blank page in Browser 1, and in Browser 2 it stayed on "Loading".
- The extension tab group was lost once mid-run and a new group had to be made.

## What the agent did about it
- Asked the tester which browser to use. The tester chose Browser 2, where the module is missing, so the bug was `Could not verify`.

## What would have avoided it
- A `profiles.local.md` saying which browser holds the admin user for each instance.

## Rerun after the permission was enabled
- The Accounts and Contacts menu entries and Create Account were still denied until the profile was changed and the page reloaded; the menu only updated after a fresh load of the home page.
- Pages, lookups and saves took 20 to 40 seconds on crm4auto, so extra cases were skipped.
- A clicked Create button can be lost while the list is still loading; check the address changed before waiting.
- Would have helped: a warmed-up profile and a check of Create permission before starting.
