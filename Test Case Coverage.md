# Records GET coverage test cases TC01 to TC38 (for the tester)

Checked on the developer's server on 2026-12-16 (TC01 to TC15) and 2026-12-17 (TC16 to TC38).
Where a step says "we saw", that is the answer on that server; your server may run an older build.

Records GET, Get Adoption flow. This one file holds all 38 test cases (TC25 is described only in the developer document). Every test case is written so you can follow it without knowing the code.

## How to read this file

- **UI** = you click in the Zoho CRM web page. **API** = you send a request with Postman (OAuth token) or any API tool. UI steps come first; an API step is used only where the page cannot send that request, and the step says why in one line.
- "Get Adoption flow" is the new way the server reads records. "IDC flow" is the old way. Run every step on the Get Adoption flow: never add `newFlow=false` to a URL, except where a step tells you to compare.
- Ask the developer to confirm the Get Adoption flow is switched on for your test organization before you start. If it is off, the old code runs and nothing here proves the new code.
- **Which caller to use.** The target for every API step is **Postman with an OAuth token** (a "plain OAuth caller"). Calls copied from the browser page, and calls that carry an `X-ZOHO-SERVICE` header, count as client calls and skip some checks; a step that needs a plain OAuth caller says so. We ran the steps from the signed-in page and, for the steps that need it, from a non-browser ticket call (not Postman OAuth). A Postman OAuth call should give the same answer.
- Placeholders in angle brackets, for example `<lead id>`, are values you take from your own organization. A value of 18 digits is an id.
- In API steps, JSON values in a URL must be URL encoded. Postman does this for you.
- "Small view" = a view with 10 to 200 records (for example a view with Lead Source = Facebook). With a view id, send only the parameters a step shows. Never add `ids`, a record id, `sort_by`, `query_id`, `child_module_field` or `uuid` to a call that carries a view id.
- "We saw" tells you the answer we got. If you get a different status code name but the same kind of answer (for example another 400 code), write down what you got and do not fail the test only for the code name.
- "Blocked on setup" = the setting a step needs is not offered in your organization; write that down and go on.
- "Needs developer assistance" = a developer must change a server setting or give you data you cannot make; write down what you were told.

## One-page overview

| Test case | Title | Type | Steps run |
|---|---|---|---|
| TC01 | Leads list: letter filter and territory filter | UI | 7 |
| TC02 | Awaiting Leads (web form records) | UI and API | 9 |
| TC03 | Leads Drafts page and Work Queue | UI | 8 |
| TC04 | One Lead in detail view: review, consent, user without activity access | UI (two API calls) | 9 |
| TC05 | Campaigns and Programs / Tiers | UI and API | 4 |
| TC06 | Deal page: contact card and contact lookup popup | UI and API | 8 |
| TC07 | Moving through pages with `page_token` | API | 7 |
| TC08 | Leads list API: filters, cross filters, errors | API | 10 |
| TC09 | List view with a view id (Kanban, Timeline, saved filter, split) | UI and API | 9 |
| TC10 | Old API version v2 | API | 5 |
| TC11 | Other single-record and list reads | API | 5 |
| TC12 | Mobile app calls (`X-ZOHO-SERVICE: crmmobile`) | API | 6 |
| TC13 | Webinar service call with `$tpId` | API | 1 |
| TC14 | Developer settings: API cache, debug log, edition without Orchestration | API (steps 1 to 6), then needs a developer (7 to 10) | 10 (1 to 6 and 9 run) |
| TC15 | Merge-text, criteria and Time fields | needs a developer, then API | 4 (not run) |
| TC16 | List API: request checks (module name case, fields, sort, date-time) | API | 7 of 7 (steps 3 and 4 need a plain OAuth call; we ran them with a ticket call from the shell; 5B held) |
| TC17 | List call with a bad or blank view id (bulk form) | API | 3 |
| TC18 | Leads view that matches no record | UI | 3 |
| TC19 | List call with a view id: wrong module, no fields | API | 2 |
| TC20 | Lead with a File Upload field, detail page | UI | 2 |
| TC21 | Standard user, Leads list with Public Read/Write/Delete sharing | UI | 4 |
| TC22 | List API v2.2: unusual fields and sort | API | 6 of 7 (step 7 needs data masking, not available) |
| TC23 | Mobile app call with a user field | API | 1 |
| TC24 | Mail-merge bulk read | API | 1 |
| TC25 | Bundles in a multi-currency organization | not in this file: the steps run but do not reach the code they were written for; see the not-covered document | |
| TC26 | Debug-log settings (needs a developer) | UI and API | 5 |
| TC27 | Lead detail page with a File Upload and an Image Upload value | UI | 2 |
| TC28 | Detail pages: Lead locked from processing, Team module record, Account with a manual territory | UI | 3 |
| TC29 | List and record API v2.2: lookup expansion, rich text, child_data, drafts, address, history | API | 7 |
| TC30 | Mail-merge bulk read: field and module variants | API | 10 of 12 (steps 8 and 9 need field types our organization does not offer) |
| TC31 | Split view sort, child territories, appointment reminder, Quote with a deleted tax | UI | 3 of 4 (step 4 needs a tax that can be deleted) |
| TC32 | List API parameters a page does not send | API | 6 of 7 (step 7 needs an organization without SalesIQ and the Visits module) |
| TC33 | Reading subform, linking, note and inventory modules directly | API | 7 of 8 (step 3 needs drafts for Leads) |
| TC34 | Lead with a consent record, and a Products view filtered by Tax | UI | 2 |
| TC35 | Territory filter and a service caller on the list API | API | 2 of 3 (step 2 needs a territory member's token) |
| TC36 | Lookup filters in the Create Deal page, and a custom module with an Auto-Number name | UI | 2 of 4 (steps 3 and 4 blocked on setup) |
| TC37 | Lookup filter and public-data API calls | API | 6 |
| TC38 | API list read with and without a GDPR API restriction on private fields | API | 4 |

---

## TC01: Leads list: letter filter and territory filter

**What it checks**: the Leads list narrows down correctly when you pick a letter, and the Accounts list narrows down when you pick a territory.

**Before you start**
- Sign in as an Administrator.
- Part B only: Territory Management is on (Setup > Security Control > Territory Management) and you are a user of the territory.

**Test data**
1. A small Leads view, so the list is easy to read: Leads > the view drop-down at the top left > **Create View** > name `QA_COV_Leads_Small`, criteria "Lead Source is Facebook" (any criteria that gives 10 to 200 Leads) > Save.
2. In that view, several Leads whose Last Name starts with **S** and several whose Last Name does not.
3. Part B: one territory with you as user and at least one Account in it. Setup > Security Control > Territory Management > **Get Started** > **Start from Scratch** > **Continue** > **Create New Territory** > name `QA_COV_North`, Assign Users = you, Permissions **Read Only** > Save. Open the territory > **Add Rule** > **Account Rule** > field **Account Name**, operator **starts with**, value `QA_COV_Terr` > Done > Save > in the information box click **Ok** (do not run the rules on existing Accounts). Then Accounts > Create Account > name `QA_COV_Terr_Account` > Save. The rule puts the Account into the territory by itself.
   Territories hold Accounts (and the Contacts and Deals of those Accounts), not Leads, so Part B runs on Accounts.

**UI steps**

Part A: letter filter
1. Open **Leads** in the top menu and choose the view `QA_COV_Leads_Small` in the view drop-down.
2. In the column title row, find **Last Name**. Right next to it is a drop-down showing **All**. Click it. Expected: a small scrollable list of letters opens. (There is no A-Z bar above the list, and no such drop-down next to First Name.)
3. Click the letter **S**. Expected: only Leads whose Last Name starts with S are listed; the address bar contains `search_letter=S&search_field=Last_Name`.
4. Open the same drop-down and pick **All**. Expected: all Leads of the view are listed again.

Part B: territory filter
5. Open **Accounts**, view **All Accounts**. Next to the title **Accounts** click the drop-down showing **All Territories**. Expected: the choices **All Territories** (ticked), **Multiple Territories**, **Without Territories** and `QA_COV_North`.
6. Pick `QA_COV_North`. Expected: the address bar contains `territory_id=<territory id>` and the list shows only the Accounts of that territory (we saw `QA_COV_Terr_Account`, "1 to 1").
7. Switch the drop-down back to **All Territories**.

**API steps**: none. The page covers everything in this test case. The error cases of the letter filter are in TC08 because the page always sends the letter together with its field.

**Clean-up**: steps 4 and 7 put the lists back. Keep the test view and territory for later runs.

---

## TC02: Awaiting Leads (web form records)

**What it checks**: the "Awaiting Leads" screens (web form records waiting for approval, duplicates, validation failed, blocked as spam) open and filter correctly.

**Before you start**
- Sign in as an Administrator.
- Leads has the **Awaiting Leads** entry in the three-dots menu of the list.

**Test data**
1. A Leads web form with "approve submitted records before adding" on and spam control on, published (Setup > Channels > Web Forms).
2. Submit the form two times with test names, so two Leads wait for approval.
3. Get one submission blocked as spam (for example by submitting many times quickly from one browser).

**UI steps**
1. Open **Leads**. Click the **three dots** menu at the top right of the list (next to Create Lead) and choose **Awaiting Leads**. (Direct address: `.../crm/org<org id>/tab/Leads/actions/approvals`.) Expected: a page with the categories **Awaiting Approval**, **Duplicate**, **Validation Failed**, **Email Parser Records** and **Blocked**, each with a count.
2. Click **Awaiting Approval**. Expected: the waiting Leads are listed with their status. Write down what you see.
3. Click **Duplicate**, then **Validation Failed**. Expected: each category opens its list without an error.
4. Click **Blocked**. Expected: the blocked records are listed.
5. In the filter panel of **Blocked**, tick only **User Blocked** and click **Apply Filter**. Expected: only user-blocked records are listed.
6. Untick it, tick only **System Blocked** and click **Apply Filter**. Expected: only system-blocked records are listed. (We ran **User Blocked**; please run this half as well, it uses different code.)
7. Sign in as a standard user (a profile without the permission to approve web records) and open one waiting Lead by its address: `https://<server>/crm/org<org id>/tab/Leads/<lead id>`. Expected: the Lead does not open for that user. We saw the message "The record you are trying to access is not available. You may not have sufficient access permissions for the record. The record may have been deleted from Zoho CRM." (the Lead belongs to someone else, so the page stops before the approve permission is shown).

**API steps**
8. `GET /crm/v8/Leads?fields=Last_Name,Awaiting_Status__s&per_page=2&approved=both` (headers: your OAuth token).
   - Expected: 200 with Leads, each carrying `Awaiting_Status__s`. We saw this answer (the waiting Lead carries `Awaiting_Status__s` empty, `Spam_Possibility__s` 0 and `$data_source_details`).
   - Why API: this call builds the same per-record data as the Awaiting page, and the page alone does not read this part of the record.
9. As the Administrator: `GET /crm/v8/Leads/<waiting lead id>`. Expected: 200; the record carries `$approval` with delegate, takeover, approve, reject, recall and resubmit (we saw all false).
   - Why API: the page cannot open a waiting record for the approve-web-records check as an Administrator.

**Clean-up**: none. The filter choices are not saved.

---

## TC03: Leads Drafts page and Work Queue

**What it checks**: the **Drafts** page lists only draft records, and the **Work Queue** shows the right records (your own, and other users' when that choice is offered).

**Before you start**
- Sign in as an Administrator.

**Test data**
1. A module with an active wizard (Setup > Customization > Wizards; create one and publish it if you have none), and a module without a wizard.
2. A Work Queue on a module whose default sharing is **not Private** (Setup > Security Control > Data Sharing Settings), for example Products with Public Read Only. Create it: left menu **Workqueue** > create queue > module Products, view **All Products** (filled in by itself) > name `QA COV WQ Products`. The name must have **no underscores**; the dialog refuses special characters.
3. A Lead owned by another user (for step 7).

**UI steps**
1. Open a module that has no wizard (we used **Leads**). Click the **three dots** menu at the top right of the list > **Drafts**. Expected: the Drafts page opens and lists only draft Leads (an empty page, "No records available", if there are none).
2. Open the module that has a wizard (we used **Contacts**). Click the three dots > **Drafts**. Expected: the Drafts page opens, listing only draft Contacts.
3. In the left menu click **Workqueue**.
4. Under the Leads group click the queue **My Leads**. Expected: only Leads you own are listed.
5. Click your queue `QA COV WQ Products`. Expected: only Products you own are listed.
6. Above the Leads list look for the drop-down **My Records**. (It is shown only when the Leads default sharing is Public.) Open it.
7. Pick **Other Users Records**. Expected: only Leads owned by other users are listed (or "No Leads found" if there are none).
8. Switch the drop-down back to **My Records**.

**API steps**: none needed.

**Clean-up**: step 8. Delete `QA COV WQ Products` if you do not want to keep it.

---

## TC04: One Lead in detail view: review, consent, user without activity access

**What it checks**: the Lead detail page loads with its review state (Approve / Reject / Submit for review), and with its consent status, and a user without access to activities can still open the Leads list.

**Before you start**
- A review process on Leads: Setup > Process Management > Review Processes. We used "Review Advertisements Leads": reviews the fields **Email** and **Annual Revenue**, criteria **Lead Source = Advertisement**.
- Two users: a standard user who creates the Lead, and an Administrator who reviews it.
- Part B: Setup > Security Control > Compliance Settings > GDPR Compliance > **Preferences** tab > "Enable GDPR compliance for modules": tick **Leads** (keep the others ticked) > **Save** ("Updated successfully").

**Test data**
1. As the **standard user** create the Lead `QA_COV_Review_Std`: Leads > Create Lead, Last Name, Company, **Lead Source = Advertisement**, Email and Annual Revenue filled > Save. It goes to **Pending for Review**.
2. A profile with no access to activities: Setup > Security Control > Profiles > **New Profile**, name `QA_COV_NoActivities`, Clone Profile = **Standard** > Create. On the profile page switch OFF **Calls, Tasks, Meetings, Services, Appointments** (each switch saves by itself). Switching off Appointments shows a box "Inventory Module Dependency ... Are you sure?": click **Yes, Proceed**. All five must be off; with only the first three the test does not work. Then Setup > Users > the standard user > pencil beside the profile name > Profile = `QA_COV_NoActivities` > Save.

**UI steps**

Part A: review process (as the Administrator)
1. Open the Lead `QA_COV_Review_Std` (click its name in the Leads list). Expected: the page loads; the header shows the label **Pending for Review** and the top right of the page body shows "0 Approved 0 Rejected". No Approve or Reject button is shown yet.
2. Reject the two reviewed fields: `POST /crm/v8/Leads/<lead id>/actions/review` with body `{"review":[{"process_fields":[{"id":"<Email field id>","status":"rejected"},{"id":"<Annual Revenue field id>","status":"rejected"}],"comments":"Invalid entry"}]}`. Field ids: `GET /crm/v8/settings/fields?module=Leads`. Why API: we found no button on the page that rejects a single field. Expected: 200 "reviewed successfully". Then **reload the Lead page**. Expected: the counter shows "0 Approved 2 Rejected", a **Reject** button appears, and a dialog **"Record is going to be rejected"** opens by itself with a drop-down **Reason for rejecting a record** (Invalid entry, Data insufficient, Data does not match), an **Add comment** link, **Cancel** and **Done**.
3. Pick **Invalid entry** and click **Done**. Expected: the header now shows **Submit For Review**, **Edit** and **Delete**, and the label "Pending for Review" is gone.
4. Reload the Lead, once as the Administrator and once as the standard user who created it. Expected: both see **Submit For Review**, **Edit**, **Delete**.

Part B: consent pending (Administrator)
5. Leads > Create Lead (Last Name, Company, Email) > Save, open it and click the **Data Privacy** tab. Switch the **Data Processing Basis** toggle on, choose **Basis = Consent** and click **Done** ("Updated Successfully!"). Do **not** click "Send consent form" (it sends an email). Expected: the tab shows Basis **Consent**, Status **Pending** and "Yet to get consent from customer". (The API ignores a Data Processing Basis in a create call, so this must be done in the UI.)
6. Reload the Lead page and then open the Leads list. Expected: both load without an error.

Part C: user without activity access
7. Sign in as the standard user with the `QA_COV_NoActivities` profile and click **Leads** in the left menu. Expected: the list loads normally with no error.
8. Set the user's profile back to **Standard** (Setup > Users > the user > pencil beside the profile name > Standard > Save).

Part D: review permissions of a Lead still pending review (Administrator)
9. API, run twice: `GET /crm/v8/Leads/<lead id>?fields=Last_Name,$review_process,$review,$approval_state` and the same with `&newFlow=false`. Use a Lead whose status is **Pending for Review** or **Pending for ReReview**. Expected: 200; `$review`, `$approval_state` and `$review_process` equal in both answers. Write down both answers.
   - Why API: the page does not show the raw permission block, and the comparison needs the second flow.

**API steps**: steps 2 and 9 (the page cannot reject a single field, and cannot compare the two flows).

**Clean-up**: step 8. Delete the test Leads and the profile `QA_COV_NoActivities` if you do not want to keep them.

---

## TC05: Campaigns and Programs / Tiers

**What it checks**: the Campaigns list and detail pages load with the campaign type, a plain API call to Campaigns works, and the Programs and Tiers lists show only the right records.

**Before you start**
- Sign in as an Administrator.
- Step 4: Partner Relationship Management (PRM) is configured. Check: the app switcher at the top left lists **PRM**, and Setup > PRM > Partner Program opens.

**Test data**
1. At least one Campaign.
2. Step 4: at least one Program (Setup > PRM > Partner Program > Create Partner Program). Tiers exist only for a **Tiered** program.

**UI steps**
1. Open **Campaigns** in the top menu. Expected: the list loads, with the campaign type column.
2. Click one campaign name. Expected: the detail page loads and shows the campaign type.

**API steps**
3. `GET /crm/v8/Campaigns?fields=Campaign_Name` with an OAuth token, **no browser session and no CSRF header** (headers: OAuth only).
   - Expected: 200 with the campaigns but **without** the campaign type (the type is added only for the web page and the mobile app).
   - Why API: the web page always counts as a client, so only a plain API caller shows this. We could not send this form from the browser page: with the page's headers the answer includes the type, and without them the server answers 401. Please run it with Postman.
4. `GET /crm/v8/Programs__s?fields=id&per_page=3` and `GET /crm/v8/Tiers__s?fields=id&per_page=3`. Precondition: PRM is enabled and one Partner Program exists (Setup > PRM > Partner Program). Expected: only programs and tiers that are not deleted. We saw: Programs 200 with 1 program, Tiers 204 (no tier exists).
   - No page of the product reads these lists, so this is an API step.

**Clean-up**: none.

---

## TC06: Deal page: contact card and contact lookup popup

**What it checks**: the small contact card on a Deal shows the contact's name with salutation, and the contact lookup popup lists contacts by approval state.

**Before you start**
- Sign in as an Administrator.
- Setup > Modules > Contacts: the business card includes **Contact Name**.

**Test data**
1. A Contact with Salutation **Mr.**, First Name and Last Name filled.
2. A Deal whose Contact Name is that Contact.
3. At least two other Contacts (so the popup has a list).

**UI steps**

Part A: contact card
1. Open **Deals** and click the name of the Deal.
2. **Reload the page first**, then move the mouse over the **Contact Name** link and wait for the small card. Expected: the card shows the name (`Mr. <First Name> <Last Name>`; only `Mr. <Last Name>` when there is no first name), owner, email, phone, mobile and department. A second hover on the same record sends no new request.

Part B: lookup popup
3. On the Deal page click **Edit** (top right of the page).
4. Next to **Contact Name** click the small magnifier icon at the right end of the box ("Open Contact Name"). Expected: a popup **Choose Contact** opens. Its top-left drop-down can show "Contacts related to <Account name>" (and "No Contacts found").
5. Open that drop-down and pick **Show All Contacts**. Expected: the list loads with contacts, both approved ones and those pending approval or rejected.
6. Close the popup with the **x** at its top right. Leave the page with **Cancel**; if it says "You have not saved your changes", click **Leave the page**.

**API steps**
Why API: the page sends the special header below only for its own hover and it does not reach the name part of the answer. The explicit `fields` list is needed.
7. `GET /crm/v8/Contacts/<contact id>?fields=Last_Name,First_Name,Salutation&approved=both` with header `X-ZOHO-SERVICE: crm/lookupTooltip`.
   - Expected: 200; `Last_Name` comes back as an object with `Last_Name` inside (composite name). We ran the `v2.2` form of this call from the signed-in page.
8. Backup for the popup filter: `GET /crm/v8/Contacts?fields=Last_Name&approval_state=approved,approval_process_pending,approval_process_rejected`. Expected: 200, contacts in those approval states.

**Clean-up**: none.

---

## TC07: Moving through pages with `page_token`

**What it checks**: the API hands out `next_page_token`, sending it back returns the next page, a token is refused when the request's sort or filter changed, and the token works with a view id and with filters.

**Before you start**
- API only. Why not the UI: the list pages with `page=2` and never sends `page_token`.
- Use API version `v8`. Never add `newFlow=false`.
- Use a plain OAuth call. Steps 6 and 7 answer differently for a call copied from the browser (see step 7).
- Always copy the token from `info.next_page_token` of the previous answer.

**Test data**
1. Leads has at least 6 records, at least 3 of them with a Last Name starting with **A**.
2. A small Leads view with at least 3 records (we used `QA_COV_Leads_Small`); note its id as `<view id>`. Use only a small view.

**API steps**
1. `GET /crm/v8/Leads?fields=Last_Name&per_page=2`. Expected: 200, 2 records, `info.page` = 1, `info.next_page_token` filled, no `previous_page_token`.
2. `GET /crm/v8/Leads?fields=Last_Name&page_token=<token from 1>`. Expected: 200, `info.page` = 2, different records from step 1, `info.previous_page_token` filled.
3. Same as step 2 plus `&per_page=1`. Expected: 200, 1 record, `info.per_page` = 1. We saw `info.page` = 3, because the token carries the offset 2.
4. `GET /crm/v8/Leads?fields=Last_Name&per_page=2&sort_by=Created_Time&sort_order=desc`, copy the token, then `GET /crm/v8/Leads?fields=Last_Name&page_token=<that token>` (no sort parameters). Expected: first call 200; second call **400** with code `TOKEN_BOUND_DATA_MISMATCH`.
5. `GET /crm/v8/Leads?cvid=<view id>&per_page=2`, copy the token, then `GET /crm/v8/Leads?cvid=<view id>&per_page=2&page_token=<token>`. Expected: 200 both times; the second returns the next 2 records of the view. Send only `cvid`, `per_page` and `page_token` here.
6. `GET /crm/v8/Leads?fields=Last_Name&per_page=2&filters={"field":{"api_name":"Last_Name"},"comparator":"starts_with","value":"A"}`, copy the token, then call again with the same `filters` plus `&page_token=<token>`. Expected: 200 both times; the second is page 2 of the A Leads.
7. Take the token from step 6 and call it with the `filters` value `"B"` instead of `"A"`. Expected from an OAuth call: **400** `TOKEN_BOUND_DATA_MISMATCH`, `param_name` = `page_token`. We ran steps 6 and 7 from the signed-in page **with the extra header `X-ZOHO-SERVICE: crm/lookupTooltip`** and got that 400. Without the header the page call answered 204 (no Lead starts with B). The plain OAuth call was not run by us.

**Clean-up**: none (read only).

---

## TC08: Leads list API: filters, cross filters, errors

**What it checks**: the Leads list API applies "modified since", the letter parameters, filters and cross filters, and answers wrong input with the right error.

**Before you start**
- API only. Why not the UI: the page never sends `If-Modified-Since`, always sends the letter together with its field, and builds its filters itself. (The normal letter filter on the page is in TC01.)
- Postman with an OAuth token that can read Leads. Version `v8`. Never add `newFlow=false`, except where step 9 says so.

**Test data**
1. A Lead with a Note titled `test` (Lead > Notes > Add Note). Without it step 4 answers 204.
2. A Blueprint on Leads with one Lead moved through a transition; note its name as `<blueprint name>`. (We built one: Setup > Process Management > Blueprint > Create Blueprint, module Leads, field Lead Status; drag the states **Not Contacted** and **Contacted** onto the canvas; draw an arrow from Not Contacted to Contacted; name both transitions (the one from None too); remove any state not linked by an arrow; Publish. Then create a Lead with Lead Status Not Contacted and perform the transition on it.)
3. Note the current time T, for example `2026-12-16T10:00:00+05:30`, then edit one Lead.

**API steps**
1. `GET /crm/v8/Leads?fields=Last_Name,Modified_Time` with header `If-Modified-Since: <T>`. Expected: 200, only Leads modified on or after T (the edited one is in).
2. `GET /crm/v8/Leads?fields=Last_Name&alphabetical_index_field=Last_Name`. Expected: 400 `DEPENDENT_PARAM_MISSING`, `param_name` = `alphabet`.
3. `GET /crm/v8/Leads?fields=Last_Name&alphabet=S&alphabetical_index_field=last_name`, then the same with `=No_Such_Field`, then with `=Email`. Expected: 200 with the S Leads (lower-case name accepted); 400 `INVALID_DATA` (`param_name` = `alphabetical_index_field`); 403 `NOT_ALLOWED` (same `param_name`).
4. `GET /crm/v8/Leads?fields=Last_Name&cross_filters=[{"include_objects":true,"relation":{"api_name":"Notes__r"},"criteria":{"field":{"api_name":"Note_Title"},"comparator":"contains","value":"test"}}]`. Expected: 200, only the Lead with the `test` note (204 if none).
5. `GET /crm/v8/Leads?fields=Last_Name&filters={"field":{"api_name":"Last_Name"},"comparator":"equal"}` (no `value`). Expected: 400 with `param_name` = `filters` and a `json_path`. We saw `DEPENDENT_FIELD_MISSING`.
6. Step 4 again **without** `"include_objects":true`. Expected: 400, `param_name` = `cross_filters`. We saw `MANDATORY_NOT_FOUND`.
7. `GET /crm/v8/Leads?fields=Last_Name&filters={"field":{"api_name":"Tag"},"comparator":"equal","value":"NoSuchTag_12345"}`. Expected: 400 `param_name` = `filters` (we saw `DEPENDENT_MISMATCH`). Then also `filters={"field":{"api_name":"Tag"},"comparator":"in","value":["NoSuchTag_1"]}`. Expected: 400 `DEPENDENT_MISMATCH`, `param_name` = `filters`. Write down both answers.
8. Step 4 with the same cross filter written 4 times in the list. Expected: 400 `LOOKUP_LIMIT_EXCEEDED` (the limit is 3).
9. `GET /crm/v8/Leads?fields=Last_Name&cross_filters=[{"include_objects":true,"relation":{"api_name":"Notes__r"},"criteria":{"field":{"api_name":"Created_Time"},"comparator":"equal","value":"not-a-date"}}]`. Expected: write down status and body. We saw 400 `DEPENDENT_MISMATCH`, `param_name` = `cross_filters`. Then send the same URL plus `&newFlow=false` and compare.
10. `GET /crm/v8/Leads?fields=Last_Name&cross_filters=[{"include_objects":true,"relation":{"api_name":"Blueprint_Logs"},"criteria":{"field":{"api_name":"Blueprint_Name"},"comparator":"equal","value":"<blueprint name>"}}]`. Expected: 200, only the Lead with a blueprint log. Write down your answer.

**Clean-up**: none (read only). The Lead edit can stay.

---

## TC09: List view with a view id (Kanban, Timeline, saved filter, split)

**What it checks**: a list request with a view id (`cvid`) handles bad filters, a saved filter, Kanban/Sheet and Timeline requests with filters, and the split view.

**Before you start**
- Use only **small views**.
- API steps use version `v2.2` (the web page uses it). Never add `newFlow=false`.

**Test data**
1. A small Leads view with a few records, note its id as `<leads view>` (we used `QA_COV_Leads_Small`).
2. A small Deals view, note its id as `<deals view>` (we used "Deals Shared by Me", 1 record). Never use "All Deals" for the API steps.
3. A saved filter on the Leads view: open the view > Filter > tick Company > contains `Fatima` > Apply Filter > **Save filter** > name `QA_COV_Saved_Filter`. Its `filter_id` is in the "count" request of the page (browser network tab shows `filter_id=<id>`).
4. A split on the Leads view: Leads > the view > Split view icon > Create Split View. Note its `split_id` (shown in the `bulk` request of the split page).
5. A saved Timeline configuration for Deals and for Leads: open the module list > click the **Timeline** icon (the fifth view icon) > in "Create Timeline View" choose Start Date (Created Time) and End Date (Modified Time) > **Create**.
6. Ids for steps 5 and 6: `<layout id>` (`GET /crm/v8/settings/layouts?module=Deals`), `<user id>` (`GET /crm/v8/users?type=CurrentUser`), `<pipeline id>` (`GET /crm/v8/settings/pipeline?layout_id=<layout id>`; a made-up id still reaches the same code if you have no Pipeline field).

**Steps**
1. API: `GET /crm/v2.2/Leads?cvid=<leads view>&approved=both&per_page=5&filters={"field":{"api_name":"Last_Name"},"comparator":"equal","value":"a","$disrupted":"notaboolean"}`. Expected: 400 `INVALID_DATA`, message "The given filters is not a valid json", `param_name` = `filters`.
2. API: `GET /crm/v2.2/Leads?cvid=<leads view>&approved=both&per_page=5&cross_filters=["abc"]`. Expected: 400 `INVALID_DATA`, "The given cross filters is not a valid json", `param_name` = `cross_filters`.
3. API: `GET /crm/v2.2/Leads?cvid=<leads view>&approved=both&per_page=5&filter_id=<filter id>&filters={"field":{"api_name":"Last_Name"},"comparator":"starts_with","value":"F"}`. Expected: 200, Leads of the saved filter that also start with F. Choose a value that matches your saved filter; with a value that matches nothing the answer is 204.
4. UI: Deals > the small Deals view > click the **Kanban/Sheet** icon. Expected: the view's Deals are shown. API: `GET /crm/v2.2/Deals?cvid=<deals view>&approved=both&per_page=5&kanban_view=true`. Expected: 200.
5. API: step 4 plus `&filters={"group_operator":"and","group":[{"field":{"api_name":"Pipeline"},"comparator":"equal","value":"<pipeline id>"},{"field":{"api_name":"Stage"},"comparator":"in","value":["Qualification"]}]}`. Expected: 200, only Deals of that pipeline and stage.
   - Variant (a), one field with two values: step 4 plus `&filters={"group_operator":"and","group":[{"field":{"api_name":"Stage"},"comparator":"in","value":["Qualification","Closed Won"]}]}`. Expected: 200.
   - Variant (b), a group inside the group: step 4 plus `&filters={"group_operator":"and","group":[{"group_operator":"and","group":[{"field":{"api_name":"Stage"},"comparator":"in","value":["Qualification"]}]}]}`. Expected: 200.
6. API: step 4 plus `&filters={"group_operator":"and","group":[{"field":{"api_name":"Layout"},"comparator":"in","value":[{"id":"<layout id>"}]},{"field":{"api_name":"Owner"},"comparator":"in","value":[{"id":"<user id>"}]}]}`. Expected: 200, only Deals of that layout and owner. Extra: the same URL with only `{"field":{"api_name":"Owner"},"comparator":"in","value":["notanid"]}` in the group: we saw 200.
7. UI: reload the Deals list, then click the **Timeline** icon. Expected: the timeline shows the Deals. Then use the Filter panel > Deal Owner > a user > Apply. Expected: the timeline narrows down. API: `GET /crm/v2.2/Deals?cvid=<deals view>&approved=both&per_page=5&view_type=timeline_view`, then the same plus `&filters={"group_operator":"and","group":[{"field":{"api_name":"Stage"},"comparator":"in","value":["Qualification"]}]}`. Expected: 200 both times.
   - Check that Leads and Contacts also answer: `GET /crm/v2.2/Leads?cvid=<leads view>&approved=both&per_page=5&view_type=timeline_view` must be 200. With a saved Timeline configuration (test data 5) it is 200 in both flows. For a module **without** a saved configuration, expected: 200; write down the answer.
8. UI: Leads > the small view > the **Split view** icon. Expected: the split's records load. API: `GET /crm/v2.2/Leads?cvid=<leads view>&approved=both&split_id=<split id>`. Expected: 200, the split's records.
9. UI: in the split view click a column title to sort, then reload. Expected: the split list still loads. (Note for later: sorting a split can leave a user sort you cannot clear in the page. To clear it: `PUT /crm/v9/settings/split_views/<split id>/actions/change_sort` without `sort_by`.)

**Clean-up**: delete `QA_COV_Saved_Filter` if you do not want to keep it. If you clicked the Timeline or Split icons, click the **List** icon again (the page remembers the last view icon).

---

## TC10: Old API version v2

**What it checks**: API version `v2` still returns the old shapes: tax as a list of names, tags without colour, a multi-select lookup as one text, territories as a list of names, and `review=false` / `approved=false` filter Leads as before.

**Before you start**
- API only. Why not the UI: the web page never uses `v2` for records.
- Use exactly `/crm/v2/` in the URL (not v2.1, not v2.2). Never add `newFlow=false`, except where a step says so.

**Test data**
1. A Product with at least one Tax and one Tag; note its id as `<product id>`.
2. Territories: an Account in a territory (see TC01 test data 3); note its id as `<account id>`.
3. Multi-select lookup: Setup > Modules and Fields > Accounts > create a field of type **Multi-Select Lookup** to Contacts (we used `QA_COV_MS_Contacts`). Create three Contacts and one Account that has all three linked: `POST /crm/v8/Accounts` with `<field api name>: [{"<field api name>": {"id": "<contact id>"}}, ...]`. Note the Account id as `<ms account id>`.
4. A Lead under review (review pending) and a Lead awaiting approval. How: a Lead under review: TC04 test data 1; a Lead awaiting approval: TC02 test data 2.

**API steps**
1. `GET /crm/v2/Products/<product id>`. Expected: 200. `Tax` is a plain list of names (we saw `["Sales Tax - 0.0 %","Vat - 0.0 %"]`); each `Tag` has `name` and `id` and **no** `color_code`.
2. `GET /crm/v2/Accounts/<account id>?fields=Account_Name,Territories`. Expected: 200, `Territories` is a list of names (we saw `["QA_COV_North"]`). With `/crm/v8/` the same field is a list of objects. An Account in no territory answers `Territories` = null.
3. `GET /crm/v2/Accounts/<ms account id>?fields=Account_Name,<multi-select field>`. Expected: 200, the linked Contacts as one text such as `Contact A, Contact B.. & More`. Also send it with `&newFlow=false` and compare. Expected: the same text in the same order.
4. `GET /crm/v2/Leads?fields=Last_Name&review=false`. Expected: 200, only Leads under review or review-rejected.
5. `GET /crm/v2/Leads?fields=Last_Name&approved=false`. Expected: 200, only the not-approved Leads (204 if there are none). Also try `&approved=false&review=true`: same Leads. We saw 200 with the two waiting Leads and a Lead pending in an approval process, equal with `&newFlow=false`. (Pending Lead: Setup > Process Management > Approval Processes > Create, module Leads, on Create Record, criteria Last Name contains `QA_COV_Approval`, one approver; then create a Lead named `QA_COV_Approval_Lead`.)

**Clean-up**: none (read only).

---

## TC11: Other single-record and list reads

**What it checks**: Deals on v9 carry a layout `rid`, a line-item module can be read directly, `apply_fields=business_card` works, and Notes can be read.

**Before you start**
- API only. Why not the UI: the web page uses v2.2 and v4 only and never sends these parameters.
- Use an **OAuth** call for step 1, not one copied from the browser: the layout line runs only for a caller without the `X-ZCSRF-TOKEN` header.
- Never add `newFlow=false`, except in step 4 (comparison).

**Test data**
1. A Deal with Account Name filled; note its id as `<deal id>`.
2. A Quote with one product line item (so `Quoted_Items` has rows).
3. A Note on a Contact; note its id as `<note id>`.

**API steps**
1. `GET /crm/v9/Deals/<deal id>`. Expected: 200; `Layout` carries `rid`; `Account_Name` has `name` and `id` and no `module` key. (We ran this from the browser page: 200.)
2. `GET /crm/v2.2/Quoted_Items?per_page=2`. Expected: 200; each line item's `Product_Name` carries `Product_Code`.
3. `GET /crm/v2.2/Leads?apply_fields=business_card&per_page=2`. Expected: 200; each Lead has only its business-card fields (we saw Full_Name, Lead_Status, Company, Owner, Email, Phone, id, Mobile).
4. `GET /crm/v9/Notes/<note id>`, then `GET /crm/v2.2/Notes/<note id>?apply_fields=business_card`. Expected: 200 for both, the note returned. Also send a plain `GET /crm/v2.2/Notes/<note id>` and the list `GET /crm/v2.2/Notes?per_page=2`. Expected: 200 for both. Write down your answers for all of these.

5. `GET /crm/v8/Leads/<lead id>?fields=Last_Name,<subform api name>` for a Lead with one subform row, and `GET /crm/v8/Leads?fields=Last_Name,<subform api name>&per_page=3`. Expected: 200; the single read returns the subform rows (we saw `Row_Note`, `Parent_Id`, `id`); the list returns only `$subforms_count` for each Lead, not the rows. The same single read with `&newFlow=false` returns the same row.
   - Test data 4: a subform on Leads: Setup > Modules and Fields > Leads > the layout > drag **Subform** from the left into the layout > name it without underscores (we used `QA COV Subform`) > Done > **Add Field** > Single Line > name > **Save**. Create a Lead with one row (the Create Lead form, or `POST /crm/v8/Leads` with `<subform api name>: [{"<column>": "row one"}]`).

**Clean-up**: none (read only).

---

## TC12: Mobile app calls (`X-ZOHO-SERVICE: crmmobile`)

**What it checks**: records read as the mobile app carry the extra names the app needs (first and last name for users and Contact/Lead lookups, multi-user lookups), and image and file upload values come back in the right shape on v5 and v6.

**Before you start**
- API only. The mobile app itself was not used; its calls are the same requests, and the header also works from the browser page.
- Send the header `X-ZOHO-SERVICE: crmmobile` on **every** call. Never add `newFlow=false`, except where step 5 says so.

**Test data**
1. A Deal with Owner and Contact Name filled; note its id as `<deal id>`.
2. A second Deal with a custom **User lookup** and a custom **Multi-User lookup** field filled: create both fields in Setup > Modules and Fields > Deals (we used `QA_COV_User_Lookup` and `QA_COV_Multi_User`), then `POST /crm/v8/Deals` with `<user lookup>: {"id": "<user id>"}` and `<multi-user field>: [{"<multi-user field>": {"id": "<user id>"}}, ...]`.
3. A Note on a Contact; note its id as `<note id>`.
4. A Lead with one image in an Image Upload field.
5. A Lead with a **File Upload** field holding one small text file: create the field in Setup > Modules and Fields > Leads (we used `QA_COV_File_Upload`); upload with `POST /crm/v8/files` (form field `file`); create the Lead with `<file field>: [{"File_Id__s": "<id returned by the upload>"}]`.

**API steps**
1. `GET /crm/v8/Deals/<deal id>`. Expected: 200. `Owner` carries `First_Name` and `Last_Name`; `Contact_Name` carries `First_Name` and `Last_Name` (null if that Contact has no first name).
2. `GET /crm/v8/Notes/<note id>?fields=Note_Title,Parent_Id`. Expected: 200; `Parent_Id` carries `First_Name` and `Last_Name` (null for a Deal parent).
3. `GET /crm/v5/Leads/<lead id>?fields=Last_Name,<image field>,<file field>`. Expected: 200; image and file entries returned; v5 has **no** audit keys such as `Created_By__s`.
4. Same as step 3 on `/crm/v6/`. Expected: 200, same entries with the audit keys present.
5. `GET /crm/v8/Deals/<second deal id>?fields=Deal_Name,<user lookup>,<multi-user lookup>`. Expected: 200; the multi-user entries carry `First_Name` and `Last_Name`; the single User lookup carries `name`, `id`, `First_Name`, `Last_Name` and `module`. Owner and Created_By carry the first and last name. Compare with `&newFlow=false`: expected, the same keys.
6. `GET /crm/v8/Leads/<file lead id>?fields=Last_Name,<file field>`; repeat on `/crm/v5/`, `/crm/v6/` and `/crm/v2.2/`. Expected: 200 with one file entry (extension, download link, file name) each time.

**Clean-up**: none (read only).

---

## TC13: Webinar service call with `$tpId`

**What it checks**: a call made by a service can read the third-party id `$tpId` of Leads.

**Before you start**
- API only. Why not the UI: the page cannot send this service header for the extension service; the webinar service header is accepted from the browser page.
- Never add `newFlow=false`.

**Test data**: at least two Leads.

**API steps**
1. `GET /crm/v8/Leads?fields=Last_Name,$tpId&per_page=2` with header `X-ZOHO-SERVICE: meeting/webinar` (Zoho Webinar service; no extension needed).
   - Expected: 200, each record carries `$tpId` (null unless a webinar or third-party id was stored). We saw this answer. The same call without the header gives 200 with no `$tpId` in the records.

**Clean-up**: none (read only).

---

## TC14: Developer settings: API cache, debug log, edition without Orchestration

**What it checks**: the API cache key is built only for the right calls, the debug log line is written, and a Lead page loads in an organization whose edition has no Orchestration.

**Before you start**
- Steps 1 to 6: ask the developer to confirm that the API cache is allowed for your organization (feature `RECORD_GET_MV3` on, `GET_RECORDS_MV_ENABLING` allows your org), and to read the server log for you. Send the calls as an API caller with an OAuth token on v3 or later: the cache is considered only for API callers with no view id, filters or record id. (We sent them from the signed-in page with the header `X-ZOHO-SERVICE: crm/lookupTooltip` and no view id, which counts as such a caller too.)
- Steps 7, 8 and 10 need a developer to change a server setting (not set, not valid) or an organization without Orchestration. We did not run them. Step 9 (debug log) needs developer assistance too: see the step and TC26 below.

**Test data**: none beyond Leads.

**API steps** (run)
1. `GET /crm/v8/Leads?fields=Last_Name,Email&per_page=5`. Expected: 200, 5 Leads, the same Leads in the same order as with `&newFlow=false`; the developer sees the cache key built in the server log. We saw this.
2. Step 1 plus `&alphabet=A`. Expected: 200, Leads for letter A; the developer sees that **no** cache key is built for this call. We saw 200.
3. Step 1 plus `&sort_by=Created_Time&sort_order=asc`. Expected: 200, oldest first; key built. We saw 200.
4. Step 1 plus `&sort_by=Modified_Time`. Expected: 200, most recently modified first (descending is the default); key built. We saw 200.
5. Step 1 plus `&sort_by=<field id of Created Time>` (Setup > Fields, Created Time; also try it with `&sort_order=asc` and with `&newFlow=false`). Expected: write down the answer. We saw 400 `INVALID_DATA` ("This field is not supported in sorting"; supported values id, Created_Time, Modified_Time) every time: v8 takes the field's API name, not its number. Another field answers 400 because v8 sorts only by id, Created Time and Modified Time. On v2.2 the field id is accepted (200, same Leads in the same order in both flows).
6. Step 1 plus `&sort_by=Created_Time&sort_order=up`. Expected: write down the answer. We saw 400 `PATTERN_NOT_MATCHED`, `param_name` = `sort_order`.

**Needs a developer** (not run)
7. API. Developer: `GET_RECORDS_MV_ENABLING` not set or `false`. Send step 1. Expected: 200, the same Leads as with `&newFlow=false`; the developer sees no cache key built.
8. API. Developer: `GET_RECORDS_MV_ENABLING` = `yes` (not valid JSON). Send step 1. Expected: 200, the same Leads; the developer sees a warning in the server log.
9. UI. **Needs developer assistance**: ask a developer to switch on the debug-log setting `RECORDS_GET_LOGGER` for your test organization on your test server (the LZ instance) before you start, and to switch it off when you are done; without it the step runs but proves nothing. Then open any Lead detail page. Expected: the page loads normally; the developer can confirm from the server log that the line "Tag List view issue" was written (you cannot see it in the page). We ran this step on our server on 2026-12-17: the page opened without an error and the developer-side check showed the line written. See TC26 below.
10. UI. Use an org whose edition has no Orchestration, with the Get Adoption flow on. Open any Lead detail page. Expected: the page loads normally. If no such org exists, write "Can not be Covered in Automation".

**Clean-up**: the developer resets the settings.

---

## TC15: Merge-text, criteria and Time fields

**What it checks**: records that hold a merge-text value, a criteria value or a Time value are read correctly.

**Before you start**
- **This needs a developer.** The three field types are not offered in Setup for any module we could see. The developer must tell you: (a) the module that has a merge-text field, (b) the module that has a criteria field, (c) the module whose Time field is `Trigger_Time` of the date-based trigger configuration, and say that the Get Adoption flow serves them.
- The steps below were written from the code; we did not run them.

**Test data (from the developer)**
1. One record with a merge-text value filled and one with it empty.
2. One record with a criteria value filled (and one with a base module) and one with it empty.
3. One record with a Time value, and one date-based trigger configuration record.

**API steps** (OAuth token or signed-in page; never `newFlow=false`)
1. `GET /crm/v8/<merge-text module>/<record id>`, once for the filled and once for the empty record. Expected: 200; the text, or null when empty.
2. `GET /crm/v8/<criteria module>/<record id>`, filled and empty. Expected: 200; `{module, query_id, criteria}`, or null when empty. A record with a base module also carries the base module.
3. `GET /crm/v8/<module with the Time field>/<record id>`. Expected: 200; a clock time such as `09:30`.
4. `GET /crm/v8/<date-based trigger module>/<record id>`. Expected: 200; `Trigger_Time` as a clock time.

**Clean-up**: none (read only).

---

## TC16: List API: request checks (wrong module case, fields, sort, date-time)

**What it checks**: the list API refuses wrong input with the right error.

**Before you start**
- API only. Why not the UI: the web page and the mobile app send list calls with their own valid parameters; these checks run only for an API caller on v3 or later, or for values the page never sends.
- Postman with an OAuth token that can read Leads. Steps 3 and 4 need a **plain OAuth caller** (we ran them with a ticket call from the shell); not the browser page, not a service header: from the signed-in page, and with each of the service headers `meeting/webinar`, `writer/mail-merge`, `crmmobile` and `crm/lookupTooltip`, these two calls count as client calls and are not checked.

**Test data**: at least 3 Leads.

**API steps**
1. Baseline: `GET /crm/v8/Leads?fields=Last_Name&per_page=2`. Expected: 200. We saw 200 with 2 Leads.
2. `GET /crm/v8/leads?fields=Last_Name` (module name in lower case). Expected: **404** `INVALID_URL_PATTERN`, "Please check if the URL trying to access is a correct one". We saw exactly this.
3. `GET /crm/v8/Leads` (no parameters), as a plain OAuth caller. Expected: **400** `REQUIRED_PARAM_MISSING`, `param_name` = `fields`. **Not seen**: from the signed-in page we saw 200 with 200 Leads (the page counts as a client call). With header `extension` we saw 400 `INVALID_SERVICE`. With a ticket call from the shell we saw 400 as expected.
4. `GET /crm/v8/Leads?fields=<51 different field API names, comma separated>` (take them from `GET /crm/v8/settings/fields?module=Leads`), as a plain OAuth caller. Expected: **400** `LIMIT_EXCEEDED`, `limit` 50, `param_name` = `fields`. **Not seen**: from the signed-in page we saw 200. With a ticket call from the shell we saw 400 as expected.
5. `GET /crm/v8/Leads?fields=Last_Name&sort_by=Last_Name`. Expected: **400** `INVALID_DATA`, "This field is not supported in sorting", `param_name` = `sort_by`. We saw exactly this.
   - 5B (**not run, held**): `GET /crm/v8/Leads?cvid=<small Leads view id>&sort_by=id`. Expected: 400 `AMBIGUITY_DURING_PROCESSING`. It puts `sort_by` together with a view id; run it only on the developer's OK.
6. `GET /crm/v2.2/Leads?startDateTime=abc`. Expected: **400** `PATTERN_NOT_MATCHED`, `param_name` = `startDateTime`. We saw exactly this.
7. `GET /crm/v2.2/Leads?endDateTime=abc`. Expected: **400** `PATTERN_NOT_MATCHED`, `param_name` = `endDateTime`. We saw exactly this.

**Clean-up**: none (read only).

---

## TC17: List call with a bad or blank view id (bulk form)

**What it checks**: the bulk list call refuses a view id that is not a number and ignores a blank one.

**Before you start**
- API only. Why not the UI: the page always sends a real view id. The `GET` form cannot test this because the security layer refuses a non-number `cvid` before the server code runs, so the **POST bulk** form is used.

**Test data**: at least 3 Leads.

**API steps**
1. Baseline: `POST /crm/v2.2/Leads/bulk?per_page=2` (empty body). Expected: 200 with Leads. We saw 200 with 2 Leads.
2. `POST /crm/v2.2/Leads/bulk?cvid=abc&per_page=2`. Expected: **400** `INVALID_DATA`, `param_name` = `cvid`. We saw exactly this.
3. `POST /crm/v2.2/Leads/bulk?cvid=%20&per_page=2` (one space). Expected: 200, the same Leads as step 1 (the blank view id is dropped). We saw 200 with the same two Leads as step 1; the security layer did not refuse it.

**Clean-up**: none.

---

## TC18: Leads view that matches no record

**What it checks**: a view with no matching records shows "no records in this view", not the empty-module screen.

**Before you start**: sign in as an Administrator. Leads has at least one record.

**Test data**: a Leads view `QA_COV_Empty_View`: Leads > the view drop-down at the top left > **Create View** > criteria **Last Name** is `ZZZ_NO_MATCH` > Save. (We created it by API with the same criteria; the page shows it the same way.)

**UI steps**
1. Open **Leads**.
2. In the view drop-down (the **...** after the view tabs, **Show custom views as Dropdown**) open **Created By Me** and choose `QA_COV_Empty_View`. Do not use the search box, a filter or a letter.
3. Expected: the list shows an empty list for this view with a "no records" text; the page does not offer "Create your first Lead" (that is the empty-module screen). We saw the view open as an empty list, not the empty-module screen; write down the exact text you see. We did not read the network answer; if you do, the bulk call should answer 204.

**API steps**: none.

**Clean-up**: switch back to **All Leads**. Delete `QA_COV_Empty_View` (Leads > **...** > **Manage Custom View** > tick it > **Delete**) or keep it. Note: the page remembers the last opened view, so the next visit to Leads opens this view again until you switch.

---

## TC19: List call with a view id: wrong module, no fields

**What it checks**: a view of another module is refused, and a view call without `fields` returns the view's columns.

**Before you start**
- API only. Why not the UI: the page always sends the view of the module it shows, and always sends `fields`.
- Use only a **small** Leads view. Send exactly the parameters shown.

**Test data**: a Contacts custom view (`<contacts view id>`; we created one with a criteria that matches nothing, which is enough for step 1); a small Leads view (`<small leads view id>`).

**API steps**
1. `GET /crm/v2.2/Leads?cvid=<contacts view id>&fields=Last_Name`. Expected: **400** `INVALID_DATA`, `param_name` = `cvid`. We saw exactly this.
2. `GET /crm/v2.2/Leads?cvid=<small leads view id>&per_page=5` (no `fields`). Expected: 200; each record carries the columns of the view. We saw 200 with 5 Leads, each with `First_Name`, `Company`, `Last_Name`, `Lead_Source` and `id`.

**Clean-up**: delete the Contacts view (Contacts > **...** > **Manage Custom View** > tick it > **Delete**).

---

## TC20: Lead with a File Upload field, detail page

**What it checks**: the detail page of a record with an uploaded file loads and shows the file field.

**Before you start**: sign in as an Administrator.

**Test data**
1. A File Upload field on Leads in the Standard layout (we used `QA_COV_File_Upload`; else Setup > Modules and Fields > Leads > Standard > drag **File Upload** > name > Save).
2. A Lead with one small file uploaded in that field (we used `QA_COV_File_Lead` with `qa_cov_small.txt`).

**UI steps**
1. Open **Leads** and open the Lead's detail page (click its name in the list, or open `.../tab/Leads/<lead id>`).
2. Expected: the detail page loads without an error and shows the File Upload field with the uploaded file. We saw the page open without an error and the File Upload field show a tile with the file name `qa_cov_small.txt` and its size (23 Bytes).

**API steps**
3. Backup to see the file entry: `GET /crm/v8/Leads?fields=Last_Name,<file upload api name>&per_page=200`, look for the Lead. We saw 200 with the file entry (extension `txt`, a download address, a delete address). Why API: the page does not show the entry's owner, creator and modifier.

**Clean-up**: none.

---

## TC21: Standard user, Leads list with Public Read/Write/Delete sharing

**What it checks**: a standard user can open the Leads list when the Leads default sharing is Public Read/Write/Delete.

**Before you start**
- An Administrator and a standard user (profile Standard, role below the top role; we used a user with profile Standard and role Manager).
- Note the current Leads default sharing first so you can put it back (we saw **Private**).

**Test data**: at least two Leads owned by the Administrator.

**UI steps**
1. As the Administrator: Setup > Security Control > **Roles and Sharing** > **Data Sharing Settings** > **Default Organization Permissions**. Point at the Leads row: the access value turns into a drop-down. Open it, choose **Public (Read/Write/Delete)**. The change is saved at once (there is no Save button). Reload the page: the Leads row shows the new value.
2. Sign in as the standard user.
3. Open **Leads** > **All Leads**. Expected: the list loads with the Leads of other owners and no error; open one Lead and check that **Edit** is offered (the Public Read/Write/Delete setting gives edit access). We opened the list as the standard user and it loaded without an error. We did not look at whether **Edit** was offered on a Lead of another owner, and we did not check that the list held other owners' Leads; please do both and write down what you see.
4. As the Administrator: put the Leads default sharing back to the old value the same way (we chose **Private**), reload and check the row.

**API steps**: none.

**Clean-up**: step 4.

---

## TC22: List API v2.2: unusual fields and sort

**What it checks**: a dotted owner field, a subform and a multi-select lookup in a list, and sorting by Layout, by a File Upload field and by Phone are handled without an error.

**Before you start**
- API only. Why not the UI: the page builds its own field list and sorts only by visible sortable columns; v8 / v9 sort only by id, Created_Time and Modified_Time, so v2.2 is used.
- Step 7 needs **data masking** on Leads Phone (Setup > Modules and Fields > **Field Masking**) and a standard user whose profile cannot unmask. On our server the Field Masking switch could not be turned on (Save answered "Sorry, something went wrong"), so step 7 was not run. Run it if your server can.

**Test data**
1. A Lead with a subform (see TC11, test data 4: a subform on Leads with one row; we used a subform field `QA_COV_Subform`).
2. A Multi-Select Lookup field on Leads to Contacts (we made `QA_COV_MS_Contacts`: Setup > Modules and Fields > Leads > Standard > drag **Multi Select Lookup** > module Contacts > Save).
3. The File Upload field of TC20.
4. Leads with Phone values. (A second Leads layout is not needed: `sort_by=Layout` works with one layout.)

**API steps**
1. `GET /crm/v2.2/Leads?fields=Last_Name,Owner.email&per_page=5`. Expected: 200 with 5 Leads. We saw 200 with 5 Leads and `info` `sort_by` id, `sort_order` desc. Also `fields=Last_Name,Created_By.email`: 200, same.
2. `GET /crm/v2.2/Leads?fields=Last_Name,<subform api name>&per_page=3` (a v2.2 list call from the signed-in page; the subform is the only field of this kind in the list). Expected: 200; the list returns only a count of subform rows, not the rows. We saw 200 and each record carried `$subforms_count`, `Last_Name` and `id`, with no subform rows.
3. (Check.) `GET /crm/v2.2/Leads?fields=Last_Name,<multi-select lookup api name>&per_page=5`. Expected: 200; the multi-select lookup is **not** in the list records. We saw 200 and the field absent from the records.
4. `GET /crm/v2.2/Leads?fields=Last_Name,Layout&sort_by=Layout&sort_order=asc&per_page=10`. Expected: 200; `info.sort_by` = Layout. We saw exactly this; the records came back in a different order from the default list (the default list is newest first).
5. `GET /crm/v2.2/Leads?fields=Last_Name&sort_by=<file upload api name>&sort_order=asc&per_page=10`. Expected: 200; `info.sort_by` = the field. We saw 200 and the same order as step 4.
6. As the Administrator: `GET /crm/v2.2/Leads?fields=Last_Name,Phone&sort_by=Phone&sort_order=asc&per_page=10`. Expected: 200, sorted by Phone. We saw 200 and `info.sort_by` = Phone, `sort_order` asc, and the same Leads in the same order as the default list; the first 10 Leads of our organization had no Phone value, so the order could not be judged. Check the order against your Phone values. The IDC flow (`&newFlow=false`) gave the same answer.
7. **Not run.** Step 6 as the standard user who cannot unmask. Expected: 200; no `sort_by` / `sort_order` in `info`.

**Clean-up**: none (read only). Keep or delete the multi-select lookup field.

---

## TC23: Mobile app call with a user field

**What it checks**: a list read as the mobile app returns user fields with the extra names the app needs.

**Before you start**: API only. Why not the UI: only the mobile app sends this service header (it works from the signed-in page too).

**API steps**
1. `GET /crm/v2.2/Leads?fields=Last_Name,Created_By&per_page=5` with header `X-ZOHO-SERVICE: crmmobile`. Expected: 200; `Created_By` returned for each Lead. We saw 200 with 5 Leads; `Created_By` carries `First_Name`, `Last_Name`, `name`, `id` and `email`.

**Clean-up**: none.

---

## TC24: Mail-merge bulk read

**What it checks**: the bulk read used by Zoho Writer mail merge returns the chosen Leads.

**Before you start**
- API only. Why not the UI: in the product Zoho Writer sends this call server to server during Mail Merge.
- Ask only plain fields (no subform, multi-select lookup or multi-user lookup), and send no `cvid` or `sort_by`.

**Test data**: three Leads; note their ids.

**API steps**
1. `POST /crm/v2.2/Leads/bulk?ids=<lead id 1>,<lead id 2>,<lead id 3>&fields=Last_Name,Email` with header `X-ZOHO-SERVICE: writer/mail-merge`. Expected: 200 with the three Leads. We saw 200 with 3 Leads (each with `Owner`, `Email`, `Last_Name`, `Currency`, `id`), and `info` = `filename` "Zoho CRM Mail Merge", `module` "Leads". Compare with `&newFlow=false`. Expected: the same keys on every Lead. Write down what you get.

**Clean-up**: none.

---

## TC26: Debug-log settings (needs a developer)

**What it checks**: with the two debug-log settings switched on, the Leads list, a Lead detail page and the list and single-record calls still answer normally while the server writes its debug log lines.

**Before you start**
- **This test needs developer assistance.** Ask a developer to switch on the two debug-log settings (`RECORDS_GET_LOGGER` and `RECORDS_SQ_GET_LOGGER`) for your test organization on your test server (the LZ instance) before you start, and to switch them off when you are done. Without them the steps run but prove nothing: no debug line is written.
- The debug lines carry record ids and queries. You cannot see them in the web page or in an API answer. The developer can confirm from the server log that each step wrote its lines; you only check that the page or the answer is normal.
- Use the Get Adoption flow: never add `newFlow=false` to a URL, except in the compare step.

**Test data**: at least three Leads.

**UI steps**
1. Open **Leads** and the list view you normally use (for example **All Leads**). Expected: the list loads without an error. We saw the list open without an error. Developer check: the log has the list's debug lines ("Entered getRecordsDO sq", "Exited getRecordsDO sq", "Exited getRecordsDO", "Exited getRecords" and the select-query lines before and after the query).
2. Open one Lead's detail page. Expected: the page loads without an error. We saw it open without an error. Developer check: the log has the same kind of lines for the record read, the lines "Entered getRecord do" and "Exited getRecord do", and the line "Tag List view issue".

**API steps** (why API: the page does not send these calls, or does not show their effect)
3. `GET /crm/v8/Leads?fields=Last_Name&per_page=2`. Expected: 200 with 2 Leads and a next-page token (`more_records` true). We saw this. Developer check: the page-token lines of the debug log. Why API: the page builds its own page links.
4. `POST /crm/v2.2/Leads/bulk?ids=<lead id 1>,<lead id 2>,<lead id 3>&fields=Last_Name,Email` with header `X-ZOHO-SERVICE: writer/mail-merge`. Expected: 200 with 3 Leads. We saw this. Developer check: the debug line "Exited getRecordsDO" for the multi-level read. Why API: Zoho Writer sends it during Mail Merge.
5. `GET /crm/v8/Leads/<lead id>?fields=Last_Name`. Expected: 200 with that Lead. We saw this. Developer check: the record-read lines of step 2.

**Compare (optional)**: send steps 3, 4 and 5 once more with `&newFlow=false`. Expected: the same answers, and the developer sees none of these debug lines (the IDC flow does not write them). We saw the same answers and none of the lines.

**Clean-up**: ask the developer to switch the two settings off again. They are server-wide while on.

---

## TC27: Lead detail page with a File Upload and an Image Upload value

**What it checks**: the detail page of a record shows its uploaded files and images with owner, creator and modifier.

**Before you start**: sign in as an Administrator.

**Test data**
1. A File Upload field on Leads with a Lead holding one file.
2. An **Image Upload** field on Leads: Setup > Modules and Fields > Leads > Standard layout > drag **Image Upload** into the layout > name it (for example `QA COV Image`) > Save. Open a Lead > Edit > upload one image into that field > Save.

**UI steps**
1. Open **Leads** and click the Lead with the file; wait about 10 seconds. Expected: the detail page loads and shows the file name in the File Upload field. (The page sends `GET /crm/v4/Leads/<lead id>`.) We saw the file tile with its name and size.
2. Open the Lead with the image. Expected: the detail page loads and shows the image in the Image Upload field. We saw the image shown.

**API steps** (backup only, if a page does not show the field): `GET /crm/v2.2/Leads/<lead id>?fields=Last_Name,<file or image field api name>`. Expected: 200 with the file / image entries (owner, created by, modified by as name and id).

**Clean-up**: none.

---

## TC28: Detail pages: Lead locked from processing, Team module record, Account with a manual territory

**What it checks**: three record states load correctly on their detail page.

**Before you start**: sign in as an Administrator. GDPR is on for Leads; Territory Management is on with a territory `QA_COV_North`.

**Test data**
1. A Lead whose processing is locked: open a Lead > **Data Privacy** tab > set **Data Processing Basis** to **Consent** > **Add Request** > **Request to stop processing data** > **Lock** > **Yes, Proceed**. A Lead that only has a Pending request is not locked; finish the lock. Do not click "Send consent form".
2. A **Team module** with one record: Setup > Modules and Fields > Create New Module > choose the **Team** access type > name `QA COV Team` > Save; create one record in it. If your organization cannot create a Team module, mark part B "blocked on setup".
3. An Account whose territory was assigned by a rule (automatic) and an Account with a manually assigned territory: open an Account > **Assign Territory** > pick `QA_COV_North` > Save. Optional: a Contact of that Account.

**UI steps**
1. Part A: open the locked Lead of test data 1 and wait about 10 seconds. Expected: the detail page loads; editing is restricted for the locked record. (The page sends `GET /crm/v4/Leads/<lead id>`.)
2. Part B: open `QA COV Team` from the module menu (the page address uses the module's own short name, for example `tab/CustomModule28`; open it from the menu, do not type the API name), then click its record. Expected: list and detail page load without an error.
3. Part C: open the Account of test data 3. Expected: the Territories section shows `QA_COV_North` as assigned manually. If you made the Contact, open it: the territory shows as inherited.

**API steps**: none (backup for part C: `GET /crm/v2.2/Accounts/<account id>?fields=Account_Name,Territories`, expected `$assigned` manually).

**Clean-up**: none.

---

## TC29: List and record API v2.2: lookup expansion, rich text, child_data, drafts, address, history

**What it checks**: unusual read parameters and field types answer without an error.

**Before you start**
- API only. Why not the UI: the page never sends dotted lookup fields with `*`, `child_data`, `state=draft` without a wizard, or reads the history module; the rich-text list form runs only for a non-client caller.
- Steps 3 and 4 need a **plain OAuth caller (Postman)**: calls from the signed-in page count as client calls and take another branch.

**Test data**
1. Step 1: a standard user (profile Standard) with their own OAuth token; Data Sharing: Accounts = **Private**; an Account owned by the Administrator (not shared); a Contact owned by the standard user whose Account Name is that Account; a second Contact of the standard user whose Account the user can read. Restore the sharing setting afterwards.
2. Step 3: a **Rich Text** (multi-line rich text) field on Leads with a long value (several thousand characters of `<p>` text) on one Lead. If your layout editor does not offer a rich text type, create it with `POST /crm/v8/settings/fields?module=Leads` and the body `{"fields":[{"field_label":"QA COV Rich Text","data_type":"textarea","textarea":{"type":"rich_text"}}]}`, then write the value with `PUT /crm/v8/Leads/<lead id>`.
3. Step 6: nothing to set up (the Deals stage history module is used).
4. Step 7: a Lead with the address fields filled (use the Lead's own address fields, and the custom address fields if your layout has them).

**API steps**
1. As the standard user: `GET /crm/v2.2/Contacts/<contact id>?fields=Last_Name,Account_Name.Phone`. Expected: 200; `Account_Name` has id and name but **no** `Phone` (the Account is not readable for that user). Then the list `GET /crm/v2.2/Contacts?fields=Last_Name,Account_Name.Phone&per_page=10`. Expected: 200.
2. As the Administrator: `GET /crm/v2.2/Contacts?fields=Last_Name,Account_Name.*&per_page=5`. Expected: 200; `Account_Name` carries the Account's fields.
3. Postman: `GET /crm/v8/Leads?fields=Last_Name,<rich text api name>&per_page=200` (also try `&ids=<lead id>`). Expected: 200; the rich text value is shortened and `$has_more` shows whether more text exists. Use `/crm/v8/`: the v2.2 list does not return the rich text field.
4. Postman: `GET /crm/v2.2/Accounts?fields=Account_Name&per_page=5&child_data={"Last_Name":"T"}` (URL encoded). Expected: 200, Accounts listed.
5. `GET /crm/v2.2/Leads?fields=Last_Name&state=draft`. Expected: 204 when Leads has no wizard (200 with draft Leads if a wizard and a draft exist). We saw 204.
6. `GET /crm/v2.2/DealHistory?per_page=5` (the Deals stage history module; if you switched on history tracking for Lead Status, use that history module's API name from `GET /crm/v8/settings/modules`). Expected: 200 with the history rows.
7. `GET /crm/v2.2/Leads/<lead id>` (no `fields`) on a Lead that has an address filled, and once on a Lead with no address. Expected: 200 both times.

**Clean-up**: restore the Accounts sharing setting of test data 1.

---

## TC30: Mail-merge bulk read: field and module variants

**What it checks**: the bulk read used by Zoho Writer mail merge handles each field type, falls back to the older answer where it must, and reads related lists.

**Before you start**
- API only. Why not the UI: in the product Zoho Writer sends this call from another host during Mail Merge.
- Every call: `POST`, header `X-ZOHO-SERVICE: writer/mail-merge` (except step 1), at most **10** ids (more ids with related lists go to an asynchronous path that needs another host), no `cvid`, no `sort_by`. The page or Postman can send these calls.
- Base call, already proven: `POST /crm/v2.2/Leads/bulk?ids=<3 lead ids>&fields=Last_Name,Email`.

**Test data** (Setup > Modules and Fields)
1. Leads: a subform with one single-line column and rows on two Leads; a note on those Leads.
2. Leads: a **Number** field with "Number separator" ticked, one Lead with 1234567; a **Decimal** field, one Lead with 12000000; one Lead whose **Title** (Designation) is `2026-12-17`.
3. Leads: an **Aggregate** (Sum) field on a subform number column, and one Lead whose subform has **no** rows. If the Aggregate field type is not offered, mark step 8 "blocked on setup".
4. Accounts: **Rollup Summary** fields: Sum of Deals Amount, Maximum of Deals Closing Date, Maximum of Deals Created Time; two Accounts with Deals and one or two Contacts each. If a date or date-time rollup is not offered, mark step 9 "blocked on setup".
5. A Contact with no Account Name.

**API steps**
1. Header `X-ZOHO-SERVICE: msword/mail-merge` instead: `POST /crm/v2.2/Leads/bulk?ids=<3 lead ids>&fields=Last_Name,Email`. Expected: 200 (the MS Word answer).
2. `POST /crm/v2.2/Leads/bulk?ids=<2 lead ids>&fields=Last_Name&sub_fields=[{"type":"related_list","fields":"Notes.Note_Content"},{"type":"subform","fields":"<subform>.<column>"}]` (URL encoded). Expected: 200 with the subform rows and notes.
3. `POST /crm/v2.2/Leads/bulk?ids=<2 lead ids>&fields=Last_Name,<subform>,<subform>.<column>`. Expected: 200 with the subform rows.
4. `POST /crm/v2.2/Leads/bulk?ids=<3 lead ids>` (no `fields`). Expected: 200 with every field of those Leads.
5. `POST /crm/v2.2/Leads/bulk?ids=<2 lead ids>&fields=Last_Name,Owner.email,Owner.phone`. Expected: 200. Then the same with `fields=Last_Name,Owner.email`. Expected: 200, Owner shown by name.
6. `POST /crm/v2.2/Leads/bulk?ids=<2 lead ids>&fields=Last_Name,Email.abc`. Expected: 200.
7. `POST /crm/v2.2/Leads/bulk?ids=<lead ids of test data 2>&fields=Last_Name,<number field>,<decimal field>,Designation`. Expected: 200; the number with thousands separators in your locale (we saw `12,34,567`), the decimal as a plain number in your locale format (we saw `1,20,00,000`), Designation exactly as entered (`2026-12-17`); a date shows in your user's date format (we saw `17/12/2026`).
8. `POST /crm/v2.2/Leads/bulk?ids=<lead with empty subform>&fields=Last_Name,<aggregate field>`. Expected: 200; aggregate empty.
9. `POST /crm/v2.2/Accounts/bulk?ids=<2 account ids>&fields=Account_Name,<currency rollup>,<date rollup>,<date-time rollup>`. Expected: 200; currency with symbol, dates in your date format.
10. `POST /crm/v2.2/Contacts/bulk?ids=<contact without account>&fields=Last_Name,Account_Name`. Expected: 200; Account Name empty.
11. `POST /crm/v2.2/Accounts/bulk?ids=<2 account ids>&fields=Account_Name&related_list_fields=Contacts.Last_Name`. Expected: 200 with each Account's Contacts.
12. `POST /crm/v2.2/Leads/bulk?ids=<2 lead ids>&fields=Last_Name,Lead_Owner,<field id of Email>,Foo`. Expected: 200; Lead_Owner shown as the owner, the field id as Email, Foo left out.

**Clean-up**: none (read only).

---

## TC31: Split view sort, child territories, appointment reminder, Quote with a deleted tax

**What it checks**: four page actions that read records in a less common way.

**Before you start**: sign in as an Administrator. Territory Management is on. Use a small Leads view (10 to 200 records) for step 1.

**Test data**
1. Step 1: on the small Leads view, set up a **Split View** (list view > view options > Split View > choose a split field, for example Lead Status).
2. Step 2: Setup > Territory Management: a parent territory with one child territory; you are a member of the parent; two Accounts assigned to the child territory.
3. Step 3: the **Appointments** module is on; create an Appointment with **Remind At** set (for example 15 minutes before).
4. Step 4: a tax that can be created and deleted (Setup > Taxes, if your organization has that page; our organization has none, so we could not run this step); a Quote with one product line item that uses it; then delete the tax; open the Quote > Edit > Save without changing the line item.

**UI steps**
1. Open the small Leads view in Split View from the view switcher (not from a link that carries a sort; with no sort applied to the whole view), open one split and sort **inside that split** by **Last Name** ascending (the split saves its own sort). If the page does not let you save a sort inside the split, save it with `PUT /crm/v9/settings/split_views/<split id>/actions/change_sort` (OAuth token). Then reload the page and reopen the split. Do not sort the whole view from the list header. Expected: the records stay sorted by Last Name.
2. Open **Accounts**, use the territory switcher, pick the parent territory and choose **and its Sub-territories**. Expected: the Accounts of the child territory are listed.
3. Open the Appointment of test data 3. Expected: the detail page shows the reminder (the page sends `GET /crm/v4/Appointments__s/<id>`).
4. Open the Quote of test data 4. Expected: the line item still shows the tax name and percentage (the tax no longer exists, so it has no id). If you cannot delete a tax, mark "blocked on setup".

**API steps** (backup for step 2 only): `GET /crm/v8/Accounts?fields=Account_Name&territory_id=<parent territory id>&includechild=true`. Expected: 200 with the child territory's Accounts.

**Clean-up**: delete the split view you created if you do not need it; creating a split view can make it the default split for the view, so set the default back.

---

## TC32: List API parameters a page does not send

**What it checks**: list parameters used by integrations and API users answer correctly.

**Before you start**
- API only. Why not the UI: no page sends a numeric `sort_by` without a view, `apply_fields`, a Layout `filters` value, `social=true`, `product_active`, or an appointment date window.
- Use a **plain OAuth caller (Postman)**. Never add a `cvid` to these calls.

**Test data**
1. Two Products: one with **Product Active** ticked, one not.
2. Two Appointments owned by you: one on a date in December 2026, one in another month.
3. Step 2b: in the top bar search > search settings, choose your own fields to search for Leads.

**API steps**
1. `GET /crm/v2.2/Leads?fields=Last_Name&sort_by=<field id of Last_Name>&per_page=10` (field id from `GET /crm/v2.2/settings/fields?module=Leads`). Expected: 200, records in the default order (newest first).
2. a) Before test data 3: `GET /crm/v2.2/Leads?fields=Last_Name&apply_fields=search_layout_fields&per_page=5`. Expected: 200 with the module's default search fields. b) After test data 3, the same call. Expected: 200 with your chosen search fields.
3. `GET /crm/v2.2/Leads?fields=Last_Name,Layout&filters={"field":{"api_name":"Layout"},"comparator":"equal","value":"<layout id>"}` (URL encoded; layout id from `GET /crm/v2.2/settings/layouts?module=Leads`). Expected: **400** `INVALID_DATA`, `param_name` = `filters`, `json_path` = `$.field.api_name` ("The given api_name seems to be invalid"). Repeat with `"value":[{"id":"<layout id>"}]`. Expected: the same 400. Write down the answer for a 21-digit number as the value.
4. `GET /crm/v8/Leads?fields=Last_Name&social=true`, then the same on `Contacts` and `Accounts`. Expected: 200; each record has `$linkedin`, `$twitter`, `$googleplus` (empty when no social profile is linked) and the record keys you asked for.
5. `GET /crm/v8/Products?fields=Product_Name,Product_Active&product_active=true`. Expected: 200, only the active product. Without the parameter: both.
6. `GET /crm/v8/Appointments__s?fields=Appointment_Name,Appointment_Start_Time&startDateTime=2026-12-01T00:00:00%2B05:30&endDateTime=2026-12-31T23:59:59%2B05:30`. Expected: 200, only the December appointment. The same with only `startDateTime`. Expected: 400 INVALID_DATA, `endDateTime` missing.
7. On an organization **without** SalesIQ integrated: `GET /crm/v8/Visits?fields=Visitor_Type`. Expected: 403 "visits integration is not enabled". In our organization the Visits module does not exist and the call answered 400 `INVALID_MODULE`, so we could not run this step; mark it "blocked on setup" if you see the same.

**Clean-up**: none (read only).

---

## TC33: Reading subform, linking, note and inventory modules directly

**What it checks**: direct reads of modules that are usually only seen inside another record.

**Before you start**
- API only. Why not the UI: pages show these modules only inside the parent record (and step 7 is the mobile app's call).
- Plain OAuth caller (Postman) unless a step says otherwise.

**Test data**
1. A Leads subform with rows on one Lead.
2. Quotes with product line items; one line item with **no** tax; a **custom field** added to the Quoted Items subform (Setup > Modules and Fields > Quotes > Quoted Items > add a field), filled on one line item.
3. A draft Lead: Leads > Create Lead > **Save as Draft** (skip step 3 if the option is not there; it is not there when drafts are not switched on for Leads).
4. A **multi-select lookup** on Leads (for example to Products) mapped in Leads > Convert mapping to a Contacts multi-select lookup; a Lead with values in it, then **converted**. If you do not map it, step 4 answers 204.
5. A note on a Lead.
6. A Quote whose line tax was deleted (see TC31 test data 4); if no tax can be deleted, skip step 7.

**API steps**
1. `GET /crm/v8/<subform module api name>?fields=<subform column api name>&per_page=5` (api name from `GET /crm/v8/settings/modules`). Expected: 200 with the rows.
2. `GET /crm/v2.2/Quoted_Items?per_page=2`. Expected: 200 with line items (the custom field shows in v2.2).
3. `GET /crm/v4/Leads/<draft lead id>`. Expected: 200 with `$state` draft.
4. `GET /crm/v2.2/<linking module api name of the multi-select lookup>?converted=true&per_page=5`. Expected: 200; `$converted_detail` names the Contact it was converted to (204 when there is no converted linking record).
5. `GET /crm/v8/Notes/<note id>?fields=Note_Title,Note_Content,Parent_Id,$se_module`. Expected: 200; `$se_module` = the parent module name (`Leads`).
6. `GET /crm/v2/Quotes/<quote id>` (version **v2** exactly), then `GET /crm/v2/Quotes` (list). Expected: 200; each line item's product carries its currency; the custom line-item field is **not** shown (v2.2 shows it).
7. `GET /crm/v8/Quotes/<quote of test data 6>` with header `X-ZOHO-SERVICE: crmmobile`. Expected: 200; the line tax shows the deleted tax's name and percentage with no id.
8. `GET /crm/v8/Quotes/<quote with an untaxed line item>`. Expected: 200; that line item's `Line_Tax` is empty (we saw an empty list).

**Clean-up**: none (read only).

---

## TC34: Lead with a consent record, and a Products view filtered by Tax

**What it checks**: a Lead's consent details load on its detail page, and a saved Products view whose criteria uses the Tax field lists the right Products.

**Before you start**: sign in as an Administrator. GDPR is on for Leads. Never click "Send consent form".

**Test data**
1. A Lead whose **Data Processing Basis** is **Consent** with a consent record linked (for example a Lead locked as in TC28 test data 1).
2. At least one tax that is on the **Tax** field of two or three Products (if your organization has no Taxes page, use a tax that already exists on some Products; our organization had one such tax).
3. Products: create a custom view `QA COV Products Tax` (the view drop-down > **New Custom View**) with criteria **Tax contains `<that tax>`** (it should match only those few Products).

**UI steps**
1. Open the Lead of test data 1 and wait about 10 seconds. Expected: the detail page loads and shows the consent state (for a locked record the page says "Record has been locked from processing"). (The page sends `GET /crm/v4/Leads/<lead id>`.)
2. Open **Products** and select the view `QA COV Products Tax`. Expected: only the Products with that tax are listed.

**API steps**: none (backup for step 1: `GET /crm/v8/Leads/<lead id>?fields=Last_Name,Data_Processing_Basis_Details`, expected 200 with `Data_Processing_Basis_Details` in the record; backup for step 2: `GET /crm/v8/Products/actions/count?cvid=<view id>`).

**Clean-up**: delete the custom view if you do not need it.

---

## TC35: Territory filter and a service caller on the list API

**What it checks**: the `territory_id` list parameter for an Administrator and for a territory member, and a list read sent by another Zoho service.

**Before you start**
- API only. Why not the UI: the page selects a territory through the view call, not through `territory_id` on a list call without a view, and step 3 is sent by Zoho Writer from another host.
- Plain OAuth caller (Postman). No `cvid`. Step 3 needs a **non-browser caller**: from the signed-in page the call does not reach the same check.

**Test data**
1. A territory with two Accounts assigned; a standard user (profile Standard) who is a member of that territory, with their own OAuth token.

**API steps**
1. As the Administrator: `GET /crm/v8/Accounts?fields=Account_Name&territory_id=<territory id>`. Expected: 200, only the territory's Accounts (v8 accepts `territory_id`).
2. As the standard user: the same call. Expected: 200, the same Accounts.
3. `POST /crm/v2.2/Leads/bulk?ids=<lead id>&fields=Last_Name,Email` with header `X-ZOHO-SERVICE: writer/mail-merge`. Expected: 200 with the Lead.

**Clean-up**: none.

---

## TC36: Lookup filters in the Create Deal page, and a custom module with an Auto-Number name

**What it checks**: the lookup popup of a field with a lookup filter lists only the matching records, for a fixed filter, a filter that uses values from the record being created, and a lookup inside a subform; and the detail page of a record whose name is an auto-number.

**Before you start**
- Sign in as an Administrator. Lookup Filter and Dynamic Lookup Filter must be offered in the field properties (if not, mark the step "blocked on setup").
- In each popup step open the browser's network tab once and check the popup's list call carries **no `cvid`** (it is `POST /crm/v2.2/Contacts/bulk?...&query_id=<id>`). If it does carry a `cvid`, skip that step.

**Test data** (Setup > Modules and Fields)
1. Step 1: a Contacts lookup on Deals (for example `QA COV Contact F1`) with a **Lookup Filter**: Contact **Alternate Mailing Address City** is `Chennai` (Contacts has no "Mailing City" in our organization; use any Contacts text field you can filter on). Two Contacts with that city Chennai, one with another city.
2. Step 2: a second Contacts lookup on Deals with a lookup filter whose values come **from the current Deal** (split over two lookup fields if the condition limit is reached):
   - Contact city = Deal Account Name;
   - Contact Phone = a new custom **Phone** field on Deals;
   - Contact Lead Source = Deal Lead Source;
   - a new custom **picklist** on Contacts = Deal Name;
   - Contact Date of Birth = Deal Closing Date;
   - a new custom **Date** field on Contacts = a new custom Date field on Deals.
   One Account exists.
3. Step 3: a Leads subform with a lookup **Contact** (to Contacts) and a lookup **Ref Account** (to Accounts); on its Contact lookup a filter whose values come from the record. If a filter from the record cannot be added inside a subform lookup, mark step 3 "blocked on setup". (Deals has no subform in our organization; the Leads subform is used instead, and the popup is opened from the Create Lead page.)
4. Step 4: a custom module whose record name field is **Auto-Number**. In our organization a new module's name field stays single line (Edit Properties offers no Auto-Number); if yours offers it, create the module, set the name field to Auto-Number and add one record. Otherwise mark step 4 "needs developer assistance" (a developer must give you a module whose record name is not a single line).

**UI steps**
1. Deals > **Create Deal** > click the lookup icon of the filtered field of test data 1. Expected: only the Chennai Contacts are listed (we saw exactly the two Chennai Contacts).
2. Deals > **Create Deal** > fill Account Name, Lead Source, Deal Name, Closing Date, the custom Phone and Date fields > click the lookup icon of the field of test data 2. Expected: the popup opens and lists only matching Contacts (an empty list is fine if none match; we saw an empty list). Then clear **Lead Source** and open the popup again. Expected: it opens without an error.
3. Create Lead > fill Last Name and Company > in the subform add a row, pick a Ref Account, then click the row's **Contact** lookup icon. Expected: the popup opens with the filtered Contacts. Also try **Add Row > Add Multiple Rows**. Expected: the popup opens. Do not save the record.
4. Open the Auto-Number module and click its record. Expected: the detail page loads and the record shows in Recent Items under its auto-number. (The page sends `GET /crm/v4/<module>/<id>?...&insert_recent_item=true`.)

**API steps**: none (TC37 covers the API forms).

**Clean-up**: do not save any Deal or Lead from the Create page; close the page.

---

## TC37: Lookup filter and public-data API calls

**What it checks**: the lookup filter query id on the list API, its error answers, nested `child_data` from a subform, and the public-data read.

**Before you start**
- API only. Why not the UI: the page sends the filter through the popup's own call, never a raw `query_id` with nested subform `child_data`, a wrong id, or a broken `child_data`; the public-data read is sent only by the public record page.
- Use the test data of TC36. Get each filter's query id from `GET /crm/v8/settings/fields?module=Deals` > the field > `lookup.query_details.query_id` (for the subform lookup use module Leads). No `cvid`.
- Postman with an OAuth token.

**API steps**
1. `GET /crm/v2.2/Contacts?fields=Last_Name&query_id=<query id of the TC36 step 1 filter>`. Expected: 200, only the Chennai Contacts.
2. The same with `query_id=1`. Expected: 400 `INVALID_DATA` on `query_id` ("Invalid queryId").
3. a) The step 2 filter of TC36: `GET /crm/v2.2/Contacts?fields=Last_Name&query_id=<query id>&child_data={"Deal_Name":"Test","Account_Name":"<account id>","Lead_Source":"Cold Call","<custom phone>":"<phone>"}` (URL encoded). Expected: 200 or 204. b) The date and picklist lookup: `child_data={"Deal_Name":"Test","Closing_Date":"2026-12-20","<custom date>":"2026-12-20"}`. Expected: 200 or 204. c) The subform Contact filter: `child_data={"Company":"Test","<subform api name>":[{"<ref account field>":{"id":"<account id>"}}]}`. Expected: 200 or 204.
4. The same as 3c with `child_data={"<subform api name>":[{},{}]}`. Expected: 400 `INVALID_DATA` on `child_data`.
5. The field-name form: `GET /crm/v2.2/Contacts?fields=Last_Name&child_module_field=Deals.<lookup field api name>`. Expected: 200 with the filtered Contacts. Without the module name (`child_module_field=<field api name>`) expected: 400 `INVALID_DATA` on `child_module_field`.
6. For a module with a field marked **public**: `GET /crm/v6/<module>/<record id>/actions/public_data?approved=both&converted=both`. Expected: 200 with the record's public fields. The module needs at least one public field first (create it with `POST /crm/v8/settings/fields?module=Leads` and `"public": true`, or tick the public property in the field's properties); otherwise the call answers 400 `NOT_ALLOWED`, "No public fields configured for the module".

**Clean-up**: none (read only).

---

## TC38: API list read with and without a GDPR API restriction on private fields

**What it checks**: a list read from an API user on a GDPR consent module answers normally when no private-field restriction is set for API, and when one is set but no restricted field is asked for.

**Before you start**
- API only. Why not the UI: calls from the signed-in web page are treated as the CRM client itself and skip this privacy check.
- Use a **plain OAuth caller (Postman)** with an Administrator's token. Send **no `X-ZOHO-SERVICE` header**: a service header picks another privacy filter and another branch.
- No `cvid`.

**Test data**
1. GDPR compliance on, with **Leads** as a consent module.
2. For step 1: Setup > Security Control > **GDPR Compliance** (Compliance Settings) > **Preferences** > "Restrict Data access through API" is **off**.
3. For step 2: mark Leads **Email** as a private field with **High** sensitivity: Setup > Modules and Fields > Leads > Email > Edit Properties > mark as private field (if the page does not offer it, use `PATCH /crm/v8/settings/fields/<Email field id>?module=Leads` with `{"fields":[{"private":{"type":"High"}}]}`; the types are Low and High). Then in the same GDPR **Preferences** page switch **on** "Restrict Data access through API", choose **Only Sensitive data**, and **Save**.
4. Afterwards: switch "Restrict Data access through API" off again and Save; unmark Email (`PATCH` the same field with `{"fields":[{"private":null}]}`, or untick the private property in Edit Properties).

**API steps**
1. With test data 2: `GET /crm/v8/Leads?fields=Last_Name&per_page=5`. Expected: 200 with Last Name.
2. With test data 3: the same call, `GET /crm/v8/Leads?fields=Last_Name&per_page=5`. Expected: 200 with Last Name; nothing masked (no restricted field was asked for).
3. With test data 3 (check only): `GET /crm/v8/Leads?fields=Last_Name,Email&per_page=5`. Expected: 200; `Email` is empty (null) in every record, also on Leads that have an email.
4. Restore test data 4 and send step 3 once more. Expected: the emails come back.

**Clean-up**: test data 4 (list in your notes what you changed).
