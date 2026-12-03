# Left panel menu customisation (Menu Customization)

Area: Setup / navigation   Last updated: 2026-12-03 by a verification of ZCRM-1108099

## What it is and where it lives
- A mode of the left navigation panel where the user chooses which top menus are pinned, their order, and which are moved out of the fixed list.
- Entry: a sliders icon ("Customize Menu", tooltip) at the top of the left panel, next to the collapse icon (observed 2026-12-03 crm28auto). It is an icon, not a text link next to the "Zoho CRM" label.
- The feature is behind a switch: it was not visible on crm28auto until it was enabled by the team on 2026-12-03.
- The panel replaces the top block of the left panel. The Teamspace part of the sidebar and the main content are dimmed while it is open.
- Header of the panel: "Menu Customization", a red X (cancel) and a green tick (save).

## How to do it
1. Open any CRM page and wait until the page has fully loaded (the top menu block can be missing for a few seconds after a fresh load).
2. Click the sliders icon at the top of the left panel. Two elements share the label "Customize Menu"; click the visible one.
3. Each row has a drag handle and an X (unpin). Unpinned rows move below a divider and show a "+" to pin them again.
4. X in the header cancels and discards the change. The tick saves (not tested yet).

## Fields, options and observed behavior
- 2026-12-03 crm28auto: first open shows 7 pinned rows: Home, Reports, Analytics, My Requests, Agents, MCP, Workqueue. Home has an X and a drag handle (no lock icon seen). No search box and no section titles were visible.
- 2026-12-03 crm28auto: unpin on Workqueue moved it under a divider with a "+". Cancel restored the normal order.
- 2026-12-03 crm28auto: the order of the top menus in the normal left panel changed between two sessions (Workqueue moved from second to last) without any action.
- 2026-12-03 crm28auto: Browser Back and Alt+Left while the panel is open: blocked on the Leads list address without a query string (page, address and edit mode stay, also with an unsaved unpin). Not blocked when the Leads address ends with `?page=1` (appears when Leads is opened a second time in a session): the address changes to Home while the page keeps showing Leads in edit mode; a second Back leaves the page and drops the edit.
- 2026-12-03 crm28auto: after Cancel, Back works normally.
- 2026-12-03 crm28auto: Save (tick) works: the pinned menus change at once and the panel closes. A reload shows the saved menu. Saved state is kept after reload.
- 2026-12-03 crm28auto: Opening Customize Menu always loads the latest saved state from the server. The normal left panel in a second open tab does not update after a save in the first tab until that tab is reloaded.
- 2026-12-03 crm28auto: Audit Log (Setup > Security Control > Audit Log, address ends `/settings/auditlog`) shows one line "<user> Updated a App named Zoho CRM" per saved change. Cancel and a save with no change add nothing. The line does not say what changed.
- 2026-12-03 crm28auto: two tabs of the same user with the edit panel open in both: the later save overwrites the earlier one with the older copy (a pin done in one tab was lost). No conflict message was shown in either tab.

## Edge cases to test
- [x] Back button while editing, with and without a change: blocked on the plain Leads address, not blocked on `?page=1` (2026-12-03 crm28auto)
- [x] Cancel (X) discards the unsaved unpin (2026-12-03 crm28auto)
- [x] Save (tick), then reload: kept (2026-12-03 crm28auto). Sign out and sign in: not tested
- [x] Same user, two tabs, both in edit mode, save one then the other: last save wins, first change lost, no warning (2026-12-03 crm28auto)
- [ ] Two different users editing at the same time (needs a second account)
- [x] Audit Log entry after Save: shown; none after Cancel or a no-change Save (2026-12-03 crm28auto). Drag reorder entry: not tested
- [ ] Intro pop-up on first use of Customize Menu: not seen on an account that had opened it before; check the freeze layer with a fresh user
- [ ] Support access user: is Customize Menu shown? (needs a support access sign-in)
- [ ] Unpin Home (should be locked in the design)
- [ ] Pin more than 5 menus, and a 6th pin
- [ ] Drag to reorder, and with the keyboard
- [ ] Search in the unpinned list
- [ ] Another user in the same org after a save
- [ ] Back from other modules or Setup pages while editing
- [ ] Reload or close the tab while editing

## Quirks and pitfalls
- Right after a fresh load the top menu block of the left panel can be missing for a few seconds. Wait and reload before judging.
- The unpin X can be clicked by position when the element has no stable label: the first row is near the top of the panel and rows are about 36 px apart (1920 wide window).
- After sign in the CRM may open the last used app (a kiosk app). Open the Home tab address directly to get the main app.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-03 | ZCRM-1108099 | crm28auto | Reproduced | Browser Back during editing was not blocked on the Leads address with a page parameter |
| 2026-12-03 | ZCRM-1108102 | crm28auto | Needs human review | Two tabs of one user: later save overwrote the earlier one; other-user case not tested (one account) |
| 2026-12-03 | ZCRM-1108112 | crm28auto | Could not verify | Support access user needs a separate sign-in that was not available; not tested |
| 2026-12-03 | ZCRM-1108116 | crm28auto | Fixed | Each saved change shows an update entry for the CRM app in the Audit Log; cancel and no-change save add none |
| 2026-12-03 | ZCRM-1109610 | crm28auto | Could not verify | Intro pop-up for the edit menu in the Vibe app: no Vibe app on the account and no intro pop-up seen in the Zoho CRM app |

## Open questions
- What is the Vibe app and how is it enabled for an org? It was not in the app switcher or Manage Apps on crm28auto (2026-12-03).
- Is the maximum 5 pinned menus or "no limit"? Is Home meant to be locked? Do changes save on the tick only?
