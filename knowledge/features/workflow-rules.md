# Workflow Rules

Area: Setup   Last updated: 2026-12-02 from a verification of DUMMY-WF-1

## What it is and where it lives
- Automation that runs actions when a record is created or edited and a condition matches.
- Menu path: Setup, then Workflow Rules in the automation group (observed crm8auto, 2026-12-01). Needs an Administrator-type profile.

## How to do it
1. Setup > Workflow Rules > Create Rule.
2. Choose the module (for example Leads), name the rule, then Next.
3. When: Record action **Create** (or Edit, or both), then Next.
4. Condition: choose a field and an operator, for example Company **is** Zoho.
5. Instant action: Add Tag(s), type the tag name.
6. Save. The rule is active after saving.

## Fields, options and observed behavior
- 2026-12-01 crm8auto: a rule on Leads, record action Create, condition Company is Zoho, action Add Tag(s) `WF_Agent_Test` (rule name `AGENT_TEST WF Company Zoho`). A new Lead with Company Zoho got the tag; it was still there after a reload.
- 2026-12-01 crm8auto: a Lead with Company "Zoho Corp" got no tag, so `is` is an exact match.
- 2026-12-01 crm8auto: a Lead with Company "zoho" (lower case) **was** tagged, so `is` ignores case.
- 2026-12-02 crm8auto: an existing Lead edited to Company Zoho got no tag, as expected for a Create-only rule.
- The Lead's Timeline shows the action: `Tag added - <tag> via Workflow Rule <rule name>`.

## Edge cases to test
- [x] Company exactly the condition value: tag added (2026-12-01 crm8auto)
- [x] Company containing the value ("Zoho Corp") with operator `is`: no tag (2026-12-01 crm8auto)
- [x] Different letter case: tagged, `is` ignores case (2026-12-01 crm8auto)
- [x] Edit an existing record to match a Create-only rule: no tag (2026-12-02 crm8auto)
- [ ] Rule with record action Edit, or Create or Edit
- [ ] Leads created through Import or the API
- [ ] The Overwrite tags option on the Add Tag action
- [ ] Value with leading or trailing spaces
- [ ] Other profiles creating the lead
- [ ] Rule inactive, then activated

## Quirks and pitfalls
- The Workflow Rules page can stay blank in a fresh browser profile (see `general/navigation-and-quirks.md`). Warm up and reload up to 4 times.
- The tag appears a few seconds after Save; reload the record before checking.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-01 | DUMMY-WF-1 | crm8auto | Fixed | Tag added on Lead create when Company is Zoho; none for other companies or on edit |

## Open questions
- Does the rule also fire for Leads created through Import? (not tested)
