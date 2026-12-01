---
name: chrome-test-profile
description: Use the dedicated browser profile (QA Agent 1 / QA Agent 2) for testing, sign in to the CRM test instance, and check who is signed in. Use before testing any bug.
---

# Dedicated test profiles

The browser tools come from two Playwright MCP servers. Each one has its own Chrome profile folder, kept apart from the tester's own Chrome (their logins and bookmarks are never touched):

| MCP server | Used for | Profile folder |
|---|---|---|
| `qa-agent-1` | User A (the main user) | `~/.cache/bugs-agent/qa-agent-1` |
| `qa-agent-2` | User B (only in multi-user cases) | `~/.cache/bugs-agent/qa-agent-2` |

If the tools are missing, the tester has not finished setup: point them to the README.

## Sign in
1. Open the **accounts** sign-in page, not the instance address (opening `crmNNauto.localzoho.com` while signed out shows the public marketing page):
   `https://accounts.localzoho.com/signin?servicename=ZohoCRM&serviceurl=https://<instance>.localzoho.com/crm/`
   where `<instance>` is the "Feature instance" from the prompt (for example `crm8auto`).
2. Enter the email, continue, enter the password (see `test-accounts`), continue.
3. **Check who you are:** open the profile picture menu. The email must be the account the tester gave, and the profile (for example Administrator) must match. If not, stop and tell the tester.

## Driving the CRM page (lessons learned)
- **Blank page:** in a new profile, pages such as Setup > Workflow Rules can stay blank on the first loads (a product race, not your mistake). Reload up to **2 times**. If still blank, report it as an observation and carry on if you can.
- **Dropdowns and menus** are custom (`lyte-drop-item`, `lyte-menu-item`). Sub-menus need a hover, and the click must happen in the same step as the hover, or the menu closes.
- **Form fields** in the Create forms sit under ids like `#Leads_fldRow_COMPANY`. Use the page snapshot to find the right element.
- **Take a screenshot or snapshot after each step** before choosing the next click.
- Close or note popups; report unexpected ones in the result.

## Never
- Never sign in to anything except the CRM test instance (and, if the prompt asks, `crm.localzoho.com` for the baseline).
- Never open the tester's other accounts or sites.
