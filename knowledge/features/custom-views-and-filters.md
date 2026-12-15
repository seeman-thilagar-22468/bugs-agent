# Custom views and filters (Leads list)

Last updated: 2026-12-15

## How to do it
- Leads list: click Filter (left panel opens). Tick a field under "Filter By Fields", pick an operator, pick a value, click Apply Filter.
- After apply, "Save filter" and an X appear next to Filter. Save filter asks for a name; the filter then shows in "Saved Filters" with its record count.
- The X next to Filter removes the filter and shows the full list.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: Lead Owner has operator "belongs to Group". Filter by a group that holds all owners, save, remove: 16 rows and Total Records 16, saved filter count 16.

## Edge cases
- [x] Lead Owner belongs to group 1 (matched all records), save, remove: counts matched
- [ ] A group that matches only some records
- [ ] Custom user lookup field with belongs to group
- [ ] Same steps on crm.localzoho.com

## Quirks
- Total Records may show a loading placeholder for a few seconds after Apply.

## Verification history
| Date | Bug | Instance | Result | Note |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1101908 | crm18auto | Needs human review | Main case showed no mismatch; group matched every record so it was weak |
