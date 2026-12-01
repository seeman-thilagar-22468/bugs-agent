# Contacts

Area: Sales   Last updated: 2026-12 from a verification of MODEB-DUMMY-1

## What it is and where it lives
- The Contacts module (left menu > Sales > Contacts). A contact can be linked to an account through the **Account Name** lookup.

## How to do it
1. Contacts > Create Contact.
2. Fill **Last Name** (required) and choose the account in **Account Name**.
3. Save, reload the contact, check the header, Overview and Timeline.

## Fields, options and observed behavior
- 2026-12 crm8auto: a contact with an account shows both in the header as `<contact> - <account>` and in Account Name on the Overview tab.
- 2026-12 crm8auto: the contact's Timeline shows `Contact Created by <user>`. That entry text **does not contain the account name**.

## Edge cases to test
- [ ] Edit the contact to change or clear the account
- [ ] Contact without an account
- [ ] Contact created by a Standard or Custom profile
- [ ] Import and API created contacts

## Quirks and pitfalls
- A bug that says "the Timeline shows the account" is ambiguous: the account is visible on the contact page but not inside the creation entry. Report exactly what is shown.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12 | MODEB-DUMMY-1 | crm8auto | Needs human review | Contact linked to an account; header, Overview and Timeline checked |

## Open questions
- Should the creation entry name the account? (a product question for the tester)
