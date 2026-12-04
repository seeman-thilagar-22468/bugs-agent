# Accounts

Area: Sales   Last updated: 2026-12 from a verification of MODEB-DUMMY-1

## What it is and where it lives
- The Accounts module (left menu > Sales > Accounts). A record has Overview and Timeline; the Contacts related list shows the contacts linked to the account.

## How to do it
1. Accounts > Create Account, fill Account Name, Save.
2. To link a contact, create or edit a Contact and choose this account in its Account Name field (see `contacts.md`).
3. Reload the Account, then open its Contacts related list and Timeline.

## Fields, options and observed behavior
- 2026-12 crm8auto: after a Contact was created with this account in Account Name, the account's **Contacts related list showed the contact with a count of 1** (after a reload).
- 2026-12 crm8auto: the account's **Timeline showed `Contact added - <contact name>`** and `Account Created`.

- 2026-12 crm4auto (restricted user): the Account page shows a Contacts section on Overview and a `Contact added - <contact>` Timeline entry after the contact was created.

## Edge cases to test
- [ ] Change the contact's account to another account: is it removed from the first account's list, what does each Timeline show?
- [ ] Clear the contact's account
- [ ] Delete the account that has contacts
- [ ] Several contacts on one account (count and order)

## Quirks and pitfalls
- crm4auto pages and saves can take 20 to 40 seconds; wait for the record URL to change before saving again (avoids duplicates).
- Check the related list count after a reload, not before.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12 | MODEB-DUMMY-1 | crm8auto | Needs human review | Contact linked to an account shows in the account's Contacts and in the Timelines (the contact's own Timeline entry does not name the account) |

## Open questions
- None yet.
