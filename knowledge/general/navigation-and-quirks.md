# CRM navigation and quirks (apply to every feature)

Area: General   Last updated: 2026-12-02 from the first runs (DUMMY-WF-1, MODEB-DUMMY-1, MODEB-DUMMY-2)

## Instances and sign-in
- The feature instance `crmNauto` is the address `https://crmNauto.localzoho.com` (observed on crm8auto, 2026-12-01).
- Opening the instance address while signed out shows the public marketing page. Sign in through the accounts page instead: `https://accounts.localzoho.com/signin?servicename=ZohoCRM&serviceurl=https://<instance>.localzoho.com/crm/` (observed crm8auto, 2026-12-01). It asks for the email, then the password, and went straight into the CRM with no extra code.
- The CRM address after sign-in has the form `/crm/org<number>/tab/<Module>/<record id>` for a record.

## Where things are (observed crm8auto, 2026-12-01 and 02)
- Left menu: modules grouped as Sales (Leads, Contacts, Accounts, Deals, Forecasts, Documents, Campaigns), Activities (Tasks, Meetings, Calls), Inventory.
- A record page has tabs **Overview** and **Timeline**; the related lists (Notes, Open Activities, and so on) are in a left panel.
- A tag shows under the record name in the header, with a pencil to edit.
- The user menu shows the signed-in user's name, not the profile. Unverified: where the profile name is shown (Setup > Users is the likely place).

## Driving the UI
- Dropdowns and menus are custom Lyte components (`lyte-drop-item`, `lyte-menu-item`). A sub-menu closes if the pointer moves away: hover and click in the same step (observed 2026-12-01).
- Create forms: each field row has an id such as `#Leads_fldRow_COMPANY`; the input is inside it (observed 2026-12-01).
- On the Create Lead form, **Save did not respond while the Company dropdown was open**; pressing Escape closed it and Save worked (observed crm8auto, 2026-12).
- Take a snapshot after each step before choosing the next click.

## Quirks
- **Blank Setup page in a fresh browser profile.** Setup > Workflow Rules stayed blank on the first visits, with the console errors `Cannot read properties of undefined (reading 'filterModulesList')` and `LR 420: Error in model of route index-workflow-rule`. It is a first-load race: the scripts are not cached yet. It worked after a few reloads (3 in the first spike) once pages had loaded. In a later run it stayed blank after 2 reloads. Warm the profile on normal pages, then reload up to 4 times. Observed crm8auto, 2026-12-01 and 02.
- After a change, **reload the page before checking** a related list count or the Timeline.
