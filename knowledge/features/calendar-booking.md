# Calendar Booking (appointments)

Area: Setup   Last updated: 2026-12-15 from a verification of ZCRM-1104332

## What it is and where it lives
- Setup > General > Calendar Booking (address ends `/settings/booking`). Tabs: Meetings, Calls. Booking forms are listed per user and as Team Booking, with Booking Form Insights (visits, booked, rescheduled, cancelled).
- Appointments and Services are separate modules (left menu, near the bottom). They were not available on crm18auto earlier on 2026-12-15 and appeared later the same day.

## How to do it
1. Setup > Calendar Booking. First time it says "Business Hours not configured": press Configure Business Hours, New Business hours, keep 24 Hours x 7 days, Save.
2. Open Calendar Booking again > Create Calendar Booking > pick the user booking (or Team Booking).
3. Fill Booking Form Name (the first text box; the second is Description) and press Next.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: step 1 of the form shows duration, venue, meeting fields and scheduling settings (minimum notice 4 days, 7 days ahead by default).
- 2026-12-15 crm18auto: after Next, step 2 stayed blank (twice). Console showed 404 for calendar-booking canvas builder scripts on the static CDN and a 400 on the validate call. No form was saved.

- 2026-12-15 crm18auto: to make an appointment you first need a Service (Services > Create: name, Duration, Service Provider(s) user, Price) and a Contact. Appointments > Create: pick Contact, Service (use the lookup window; typed search found nothing), start date, name.
- 2026-12-15 crm18auto: after the Service is picked a required Service Provider field appears; its list was empty and the users call had ids=undefined (400), so Save was blocked.
- The Appointment form has a Reschedule Information section (Rescheduled From, Reason, Note, Rescheduled By).

## Edge cases to test
- [ ] Book a meeting from the booking page, then reschedule it
- [ ] Reschedule to the same slot, a past slot, a slot outside business hours
- [ ] Cancel after reschedule
- [x] Create booking form past step 1: blocked by blank step 2 (2026-12-15 crm18auto)

## Quirks and pitfalls
- Configure Business Hours opens in a new browser tab.
- After a blank wizard, reloading the Calendar Booking list shows no saved form.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1104332 | crm18auto | Could not verify | Booking wizard step 2 blank; rerun: Service Provider list empty on Appointment form, so no appointment |

## Open questions
- Is the blank step 2 only a test-environment build problem?
- Does the empty Service Provider list (users call with ids=undefined) come from the record GET change?
