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

## Observed again (2026-12 crm4auto, restricted user)
- A contact created with an account shows `<contact> - <account>` in the header. Its Timeline shows only `Contact Created by <user>`, no account name. Same as on crm8auto.

## Edge cases to test
- [ ] Edit the contact to change or clear the account
- [ ] Contact without an account
- [ ] Contact created by a Standard or Custom profile
- [ ] Import and API created contacts

## Quirks and pitfalls
- 2026-12 crm4auto: a restricted user's left menu can lack Contacts and Accounts entirely (only Leads, Deals, Documents, Campaigns and activities). Check the menu before planning a Contacts test. Different browsers can hold different orgs and users.
- A bug that says "the Timeline shows the account" is ambiguous: the account is visible on the contact page but not inside the creation entry. Report exactly what is shown.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12 | MODEB-DUMMY-1 | crm8auto | Needs human review | Contact linked to an account; header, Overview and Timeline checked |
| 2026-12 | MODEB-DUMMY-1 | crm4auto | Could not verify | Chosen browser profile had no Contacts or Accounts modules, so nothing was tested |
| 2026-12 | MODEB-DUMMY-1 | crm4auto | Needs human review | Rerun after permissions were enabled; account lists the contact, contact Timeline entry does not name the account |

## Open questions
- Should the creation entry name the account? (a product question for the tester)
