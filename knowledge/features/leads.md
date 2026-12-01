# Leads

Area: Sales   Last updated: 2026-12-02 from a verification of MODEB-DUMMY-2

## What it is and where it lives
- The Leads module (left menu > Sales > Leads). A record has Overview and Timeline tabs; related lists (Notes, Leads History, Open Activities, and so on) are in the left panel.

## How to do it
1. Leads > Create Lead.
2. Fill **Last Name** (required) and, if needed, Company (`#Leads_fldRow_COMPANY`).
3. Save. If Save does not respond, press Escape to close an open dropdown first.
4. Reload the record before checking tags, related lists or the Timeline.

## Fields, options and observed behavior
- 2026-12-01 crm8auto: a Lead saved with only Last Name and Company is created; its header shows the name and the account/company.
- 2026-12-02 crm8auto: tags appear under the record name; the Timeline tab lists `Lead Created` at the bottom and later actions above it.

## Edge cases to test
- [ ] Required fields left empty
- [ ] Very long values in Last Name and Company
- [ ] Duplicate leads
- [ ] Convert a Lead (to Contact, Account, Deal)
- [ ] Lead created by a Standard or Custom profile

## Quirks and pitfalls
- Save can be unresponsive while the Company dropdown is open (observed 2026-12 crm8auto): press Escape.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-01 | DUMMY-WF-1 | crm8auto | Fixed | Lead create with Company Zoho gets a workflow tag |
| 2026-12 | MODEB-DUMMY-2 | crm8auto | Fixed | Note added to a Lead shows in Notes and the Timeline |

## Open questions
- None yet.
