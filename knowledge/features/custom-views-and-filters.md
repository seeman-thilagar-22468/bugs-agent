# Custom views and filters (Leads list)

Last updated: 2026-12-15

## How to do it
- Leads list: click Filter (left panel opens). Tick a field under "Filter By Fields", pick an operator, pick a value, click Apply Filter.
- After apply, "Save filter" and an X appear next to Filter. Save filter asks for a name; the filter then shows in "Saved Filters" with its record count.
- The X next to Filter removes the filter and shows the full list.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: Lead Owner has operator "belongs to Group". Filter by a group that holds all owners, save, remove: 16 rows and Total Records 16, saved filter count 16.

- 2026-12-15 crm18auto Contacts: Contact Owner belongs to Group, group with no owners: 0 rows; group with all owners: 17; group with only one owner: 4 rows. In every case the saved filter count matched and removing the filter showed 17 rows and Total 17.
- Setup > Users and Control > Groups (Create Group, name, Next, tick users, Save) makes a group for a partial match. Tick users by clicking the visible box, not the hidden input.

## Sorting (list view)
- Toolbar Sort button opens "Sort By": pick a field, pick Ascending or Descending, Apply. The sort is saved for the view and survives a reload. The address gets sort_by and sort_order.
- 2026-12-15 crm18auto: sorted Contacts by Owner (user), Last Name (text) and Leads by Custom Currency (number), both orders: all correct. Blank values come first in ascending order.
- Typing sort_order in the address does not override a saved sort. Applying the same order that is already in the address may not redraw the list until reload.
- crm.localzoho.com returned a 502 page on 2026-12-15, so no baseline was possible.

## Edge cases
- [x] Lead Owner belongs to group 1 (matched all records), save, remove: counts matched
- [x] A group that matches only some records (Contacts): counts matched
- [ ] Custom user lookup field with belongs to group
- [ ] Sort date, picklist, multi-select, lookup fields; sort in kanban/sheet/split views; sort across pages; sort with a filter
- [ ] Same steps on crm.localzoho.com (opens the same org for this profile)

## Quirks
- Total Records may show a loading placeholder for a few seconds after Apply.

## Verification history
| Date | Bug | Instance | Result | Note |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1101908 | crm18auto | Needs human review | Main case showed no mismatch; group matched every record so it was weak |
| 2026-12-15 | ZCRM-1101908 | crm18auto | Needs human review | Contacts rerun with none, all and partial group: no mismatch, bug not reproduced |
| 2026-12-15 | ZCRM-1080086 | crm18auto | Needs human review | Sort by user, text and currency fields worked in both orders; many field types and views untested |
