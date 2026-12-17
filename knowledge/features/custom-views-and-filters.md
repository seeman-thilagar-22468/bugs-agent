# Custom views and filters (Leads list)

Last updated: 2026-12-17

## How to do it
- Leads list: click Filter (left panel opens). Tick a field under "Filter By Fields", pick an operator, pick a value, click Apply Filter.
- After apply, "Save filter" and an X appear next to Filter. Save filter asks for a name; the filter then shows in "Saved Filters" with its record count.
- The X next to Filter removes the filter and shows the full list.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: Lead Owner has operator "belongs to Group". Filter by a group that holds all owners, save, remove: 16 rows and Total Records 16, saved filter count 16.

- 2026-12-15 crm18auto Contacts: Contact Owner belongs to Group, group with no owners: 0 rows; group with all owners: 17; group with only one owner: 4 rows. In every case the saved filter count matched and removing the filter showed 17 rows and Total 17.
- Setup > Users and Control > Groups (Create Group, name, Next, tick users, Save) makes a group for a partial match. Tick users by clicking the visible box, not the hidden input.

## Empty custom view (test case TC18, 2026-12-17 crm18auto)
- Create: tabs row "..." > New Custom View > name, criteria (field, operator, value), Save. The new view opens at once.
- A view with criteria Company is ZZZ_NO_MATCH shows an empty list with "No Leads found." and Total Records 0, also after reload. It does not show the "create your first lead" screen.
- Switch back to All Leads from the tab row; the list remembers the last opened view.

## Sorting (list view)
- Toolbar Sort button opens "Sort By": pick a field, pick Ascending or Descending, Apply. The sort is saved for the view and survives a reload. The address gets sort_by and sort_order.
- 2026-12-15 crm18auto: sorted Contacts by Owner (user), Last Name (text) and Leads by Custom Currency (number), both orders: all correct. Blank values come first in ascending order.
- Typing sort_order in the address does not override a saved sort. Applying the same order that is already in the address may not redraw the list until reload.
- crm.localzoho.com returned a 502 page on 2026-12-15, so no baseline was possible. On 2026-12-17 it opened the same org and the same saved view as crm18auto, so a baseline shows the same data and the same sort.
- 2026-12-17 crm18auto Leads: Company (text) descending, Created Time (date-time) both orders and Lead Status (picklist) descending were all in the right order. Blank values come first in both orders.
- Sort field list has about 50 fields; the list search box finds a field. Custom Date sort could not be judged because the values were blank.
- 2026-12-17 crm18auto Contacts (314 records): Created Time asc and desc and Lead Source (picklist) desc were in the right order; blanks come first in desc.
- A field that is not a list column must be added first (table settings icon > Manage Columns). Saving Manage Columns clears the active sort.

## View types and letter filter (coverage cases TC01, TC09, 2026-12-17 crm18auto)
- Letter filter: in the Leads list, open the "All" drop-down above the Last Name column. Pick a letter. The address gets `search_letter` and `search_field`. Only records with that first letter show. Pick All to reset. Worked on a 71-record view.
- Kanban icon (2nd) opens an existing kanban without error. Cards stay in an empty column when the grouping field has no values.
- Timeline icon (5th) opens "Create Timeline View" the first time. Pick a Start Date and an End Date (date or date-time fields), then Create. With Created Time and Modified Time the timeline loaded and showed all 71 records.
- Split view icon (6th) opens a "create split view" page first. Not configured in this run.
- Territory letter filter is not testable when Territory Management is off (no "All Territories" drop-down).
- Awaiting Leads (Leads > Actions) shows counters per queue and a Blocked tab with User Blocked and System Blocked. Drafts pages show "No records available" when empty.

- Split view (coverage case TC31, 2026-12-17 crm18auto): the 6th view icon opens "Create Split View" (Name, Picklist/User or Criteria, Split By field, Share with). Saving with Split By Lead Source opened the split page with up to 10 splits, "Records Per Split" 10 and a toast "Split View created successfully". Sorting inside one split was not finished (screenshots timed out on the long page).
- Detail page with File Upload and Image Upload values (TC20, TC27, 2026-12-17): Leads already had "Custom File Upload" and "Custom Image Upload" fields in the Custom Section. In Create Lead, "Choose file" > "Upload File" > click the drop area > pick a file > Attach. "Upload Image" > Browse > Attach. The saved Lead detail page showed the file tile (name, size) and the image. Works without error.
- Appointments module and a Products Tax filter were not available in this org (no Appointments in the menu, only 3 Products, no tax data), so TC31 step 3 and TC34 step 2 could not be run.

## Edge cases
- [x] Lead Owner belongs to group 1 (matched all records), save, remove: counts matched
- [x] A group that matches only some records (Contacts): counts matched
- [ ] Custom user lookup field with belongs to group
- [x] Created Time and Lead Status sort: correct
- [ ] Sort Custom Date with real values, multi-select, lookup fields; sort in kanban/sheet/split views; sort across pages; sort with a filter
- [ ] Same steps on crm.localzoho.com (opens the same org for this profile)

## Quirks
- Total Records may show a loading placeholder for a few seconds after Apply.

## Verification history
| Date | Bug | Instance | Result | Note |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1101908 | crm18auto | Needs human review | Main case showed no mismatch; group matched every record so it was weak |
| 2026-12-15 | ZCRM-1101908 | crm18auto | Needs human review | Contacts rerun with none, all and partial group: no mismatch, bug not reproduced |
| 2026-12-15 | ZCRM-1080086 | crm18auto | Needs human review | Sort by user, text and currency fields worked in both orders; many field types and views untested |
| 2026-12-17 | ZCRM-1080086 | crm18auto | Needs human review | Date-time, text and picklist sorts correct in Leads; blanks first in both orders; many types and views untested |
| 2026-12-17 | ZCRM-1080086 | crm18auto | Needs human review | Contacts rerun: date-time and picklist sorts correct; other types and views untested |
| 2026-12-17 | coverage TC01-TC10 | crm18auto | Partly run | Letter filter, Awaiting Leads, Drafts, timeline and kanban views, campaign type worked; API, two-user and territory steps not run |
| 2026-12-17 | coverage TC11-TC38 | crm18auto | Partly run | File and image upload detail page passed; split view created; API, territory, GDPR, two-user and developer cases not run |
