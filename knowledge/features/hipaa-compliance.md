# HIPAA Compliance settings (and records in HIPAA modules)

Area: Setup   Last updated: 2026-12-15 from a verification of ZCRM-1110410

## What it is and where it lives
- Setup > Security Control > Compliance Settings > **HIPAA Compliance** tab (address ends `/settings/compliance/hipaa`).
- A toggle "Enable HIPAA Compliance settings" and a module dropdown with checkboxes (Leads, Contacts, Vendors, Custom Module, NewDBModules on crm18auto).
- Below: four restrict switches (Zoho apps, third-party apps, API access, export), all off on crm18auto.

## How to do it
1. Setup > Compliance Settings > HIPAA Compliance tab.
2. Open the module dropdown, tick the module, press Save. A toast says "Updated successfully".
3. Open the module list and create a record to check it.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: with HIPAA on for Leads and Vendors, and then also Contacts, the three lists opened with no error.
- 2026-12-15 crm18auto: a new Lead, Vendor and Contact each opened its detail page right after Save. Lead data was still there after a reload. HIPAA modules get a **Data Privacy** tab on the record page.
- 2026-12-15 crm18auto: crm.localzoho.com showed the same org and data as crm18auto for the same profile.

## Edge cases to test
- [ ] Turn HIPAA off and re-check the lists and new records
- [ ] Restrict switches on (API, export) and then list and detail pages
- [ ] Custom modules in HIPAA
- [x] List and detail after create, Leads, Vendors, Contacts: opened fine (2026-12-15 crm18auto)

## Quirks and pitfalls
- A guessed Setup address returns a 400 error page; go through the Setup home menu or use the address above.
- The module dropdown needs the label span clicked; wait for "Personal Health Data Handling" before clicking.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1110410 | crm18auto | Needs human review | Lists and new record detail pages fine with HIPAA on; turning it off not tested |

## Open questions
- Does turning HIPAA off change list or detail behavior?
