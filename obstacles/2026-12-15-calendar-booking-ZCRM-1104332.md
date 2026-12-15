# ZCRM-1104332 (Calendar Booking, 2026-12-15, crm18auto)

## What blocked or slowed the run
- The org had no Business Hours, so Calendar Booking first showed a blocking dialog.
- The booking form wizard went blank after step 1 (twice). The page scripts for it returned 404 from the static server, so no booking form or appointment could be made.
- Screenshots timed out while the wizard was blank.
- Menu items in the Create Calendar Booking dropdown had duplicate menus on the page; a precise selector was needed.

## What the agent did about it
- Created Business hours (24 Hours x 7 days), retried the wizard once, read the console, then ended as Could not verify.

## What would have avoided it
- A test org with a working booking form already created, or a note when the wizard scripts are not deployed on the instance.

## Rerun after the Appointments module appeared
- Needed a Service and a Contact first. The typed Service search found nothing; the lookup window worked.
- The required Service Provider field stayed empty (users call with ids=undefined returned 400), so no appointment could be saved.
- A page leave prompt (unsaved form) blocked the next address once; it needed to be accepted.
- Would have helped: an existing Service and Appointment in the org.
