# Notes and Timeline

Area: General (record pages)   Last updated: 2026-12 from a verification of MODEB-DUMMY-2

## What it is and where it lives
- **Notes** is a related list on a record (left panel). **Timeline** is a tab on the record next to Overview, listing what happened to the record, newest first.

## How to do it
1. Open the record (for example a Lead), find **Notes** in the left panel, add a note (optional title, text), Save.
2. Reload the record.
3. Check the Notes list (count and text) and the Timeline tab.

## Fields, options and observed behavior
- 2026-12 crm8auto (Lead): a note shows in Notes with the count updated after a reload.
- 2026-12 crm8auto (Lead): the Timeline shows `Note added - <note text> by <user>` above `Lead Created`.
- 2026-12 crm8auto (Lead): a note with a title shows the title in bold in the list, and the Timeline shows both notes in order.

## Edge cases to test
- [x] A note with a title and text: listed and in the Timeline (2026-12 crm8auto)
- [x] Two notes: count 2, both in the Timeline in order (2026-12 crm8auto)
- [ ] Edit a note: what does the Timeline show?
- [ ] Delete a note: what does the Timeline show?
- [ ] A note with an attachment
- [ ] A note with "Share to customer" ticked
- [ ] Add a note from the Notes tab in the module list instead of the record
- [ ] A very long note

## Quirks and pitfalls
- Always reload before checking the count or the Timeline.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12 | MODEB-DUMMY-2 | crm8auto | Fixed | A note added to a Lead appears under Notes and in the Timeline, also a second note with a title |

## Open questions
- None yet.
