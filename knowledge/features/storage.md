# Storage (Setup)

Area: Setup   Last updated: 2026-12-15 from a verification of ZCRM-1101965

## What it is and where it lives
- Setup > Data Administration > Storage (address ends `/settings/storage`). Tabs: Data Storage, File Storage (WorkDrive, Miscellaneous), Email Storage.
- Seen by the admin user on crm18auto.

## How to do it
1. Setup home > Data Administration > Storage.
2. Switch tabs; each tab changes the address (`?type=file`, `?type=email`).

## Fields, options and observed behavior
- 2026-12-15 crm18auto: all three tabs opened for the admin with no permission error; a direct reload and the same address on crm.localzoho.com also worked (same org).
- 2026-12-15 crm18auto: Data Storage lists modules with record count and size; it first shows "Calculation In Progress" with an empty bar while the table is already filled.
- 2026-12-15 crm18auto: Email Storage shows used space per user and the configuration state (Not Configured).

## Edge cases to test
- [x] Admin opens each tab and reloads: fine (2026-12-15 crm18auto)
- [ ] Non-admin user opens Storage
- [ ] Org with the email movement feature on
- [ ] Add Storage and Manage Subscription actions

## Quirks and pitfalls
- The Miscellaneous sub tab text also appears in a description; click the tab by role.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1101965 | crm18auto | Fixed | Storage and its three tabs open for the admin; reload and baseline address fine |

## Open questions
- Can the email movement feature flag be seen from the UI?
