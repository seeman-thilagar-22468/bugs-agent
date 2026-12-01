---
name: chrome-test-profile
description: Start or reuse the agent's own Chrome profile (QA Agent 1, 2 or 3), sign in to the CRM test instance, and check who is signed in. Use before testing any bug.
---

# The agent's own Chrome profiles

Chrome is started by a small launcher; the browser tools only attach to it. Each profile has its own folder, separate from the tester's own Chrome (their logins and bookmarks are never touched):

| Browser tools | Launcher number | Used for | Folder | Port |
|---|---|---|---|---|
| `qa-agent-1` | `1` | User A (the main user) | `~/.cache/bugs-agent/qa-agent-1` | 9333 |
| `qa-agent-2` | `2` | User B (multi-user cases) | `~/.cache/bugs-agent/qa-agent-2` | 9334 |
| `qa-agent-3` | `3` | User C (rare 3-user cases) | `~/.cache/bugs-agent/qa-agent-3` | 9335 |

## 1. Start or reuse (always first)
Run `node scripts/browser.js start 1` (and `2` or `3` only when a second or third user is needed).
- `ready (already open)`: that profile's Chrome is already running; **use it**, do not open another.
- `ready (started)`: it was started now.
- Exit code 2 ("open in a Chrome window that was not started by this script"): the profile is open in some other Chrome. Do not wait. Switch to the next free profile number for this run (for example 3) if a spare one exists; otherwise finish as `Could not verify` with that reason.
- Exit code 3 (Chrome missing or did not start): finish as `Could not verify` with the message.
Use the browser tools only after `ready`.

## 2. Sign in
1. If a CRM user is already signed in (the profile was reused) and it is not the user you need, sign out first. This is the agent's own profile.
2. Open the **accounts** sign-in page, not the instance address (opening `crmNNauto.localzoho.com` while signed out shows the marketing page):
   `https://accounts.localzoho.com/signin?servicename=ZohoCRM&serviceurl=https://<instance>.localzoho.com/crm/`
   where `<instance>` is the "Feature instance" from the prompt (for example `crm8auto`).
3. Enter the email, continue, enter the password (rules in `test-accounts`), continue.
4. **Check who you are** in the profile picture menu: the email and the profile (for example Administrator) must be the user you chose. If not, sign out and redo it once; if it is still wrong, finish as `Could not verify`.

## 3. Driving the CRM page (lessons learned)
- **Warm up once per profile:** a brand-new profile has no CRM scripts cached, and Setup pages can stay blank (a CRM first-load race, not your mistake). Before the first Setup page, open a few normal pages (Leads list, one record, Setup home) and let each finish loading.
- **Blank page or "LR 420" / `filterModulesList` error:**
  1. wait 5 seconds and reload, **up to 4 reloads**;
  2. then reach the page by clicking through the Setup menu instead of the direct address;
  3. still blank: write it as an observation and carry on with whatever can be tested without that page. If the bug cannot be tested without it, the result is `Could not verify` with that reason. **Do not wait for the tester.**
- **Dropdowns and menus** are custom (`lyte-drop-item`, `lyte-menu-item`). Sub-menus need a hover, and the click must happen in the same step as the hover, or the menu closes.
- **Create forms:** fields sit under ids like `#Leads_fldRow_COMPANY`. Use the page snapshot to find the right element.
- Take a snapshot or screenshot after each step before choosing the next click.
- Report unexpected popups in the result.

## 4. Never
- Never sign in to anything except the CRM test instance (and `crm.localzoho.com` when the prompt asks for a baseline).
- Never open the tester's other accounts or sites.

## 5. At the end
`safe-stop-and-report` signs out and **closes every profile you started** (`node scripts/browser.js stop N`). Always.

## Harmless
A yellow bar about an "unsupported command-line flag" can only appear in a window that an older setup opened. Ignore it or close it.
