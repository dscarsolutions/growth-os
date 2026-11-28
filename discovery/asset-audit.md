# Asset and access audit (phase D2)

A read-only inventory of what exists and who holds access. Nothing is changed during the audit. Output: `knowledge/systems-map.md`, `knowledge/automation-registry.md`, the audit log, `plan/p1-backlog.md`, exports under `evidence/artefacts/d2/`.

## 1. Rules

1. **Read-only.** Look, read, export. Do not edit, post, send, publish, pause, delete, renew, buy or change any setting or permission. If a step needs a click that changes something, do not take it.
2. **Access methods, best first:** (1) public pages you can open without signing in; (2) an export file the founder downloads and places in the repository; (3) read-only access the founder grants (a viewer role, an API key limited to read, or a connector), recorded as a `permission` row with an expiry (default 14 days); (4) the founder reads figures aloud or shares a screen; (5) screenshots. Method 5 is the weakest: say so in the log. `[D-OBSERVED]` Exports beat transcriptions: numbers typed from screens could not be re-verified later in the source business.
3. **Credentials.** Record who holds each login, never the login. If the founder pastes a credential: do not store it, say so, and ask the founder to change it.
4. **Never log in as the founder** with their credentials. Access is the founder's own session (they navigate, you read what they show), or a viewer role created by the founder for the AI.
5. **Log every look.** The audit log has one line per system: what was opened, how, when (UTC), read-only yes or no.
6. **Unexpected activity:** stop and tell the founder (rule 11 in `PROTOCOL.md`). Do not switch anything off during the audit.

## 2. systems-map.md columns
`| System | Category | Where (URL or product, no credentials) | Login holder (role or person) | Backup admin | Two-step sign-in (yes/no/unknown) | Recovery email is a business address (yes/no/unknown) | AI access (none/read-only/other) | Last checked (UTC) | Notes |`

Use the columns the template in `knowledge/systems-map.md` already defines when they differ; keep every item above.

## 3. Checklist by category

For each category: find the public part first, ask for the private part, add a row (a row saying "none exists" counts), and add backlog rows for gaps.

| # | Category | What to inventory | How to check read-only | Backlog trigger |
|---|---|---|---|---|
| 1 | Domain and DNS | Domain names, registrar, renewal date, who is the registrant; email records | Public registration record; registrar account shown by the founder | Registrant is a person who has left; renewal under 60 days; no backup admin |
| 2 | Website or store | Platform, plan, admin users, theme or code location, apps and plugins, forms, checkout, policies pages | Public pages; page source (generator, scripts); admin user list shown by the founder | Forms never tested; policies missing; apps with unknown purpose |
| 3 | Analytics and tag manager | Analytics properties, tag manager containers, events defined, goals or conversions | Page source for tool names; founder shows account (viewer) | Tags present but no conversion actions; no property; nobody looks |
| 4 | Pixels and conversion APIs | Ad-platform pixels, server-side events | Page source; the platform's event debug view shown by the founder | Pixel without events; duplicate pixels |
| 5 | Search consoles | Google and Bing site verification; sitemaps; indexing state | Founder shows property list; look for verification meta tags | Not verified; previews indexed |
| 6 | Ad accounts | Platforms, account IDs, payment method owner, campaigns running, rules, budgets | Public ad libraries; founder shows account (viewer) | Campaigns running without tracking; no spend limit; unknown campaigns |
| 7 | Social accounts | Platform, handle, type (business or personal), admins, linked tools, scheduler | Public profiles; admin list shown by founder | Personal account used for the business; no backup admin; connected apps unknown |
| 8 | Messaging channels | Business email provider, shared inbox, SMS tool, WhatsApp or chat tool, social DM inboxes, phone numbers and forwarding | Founder shows settings; test is read-only (no test sends) | Messages arrive at a person who has left; no response owner |
| 9 | Business listings and directories | Map profile, other directories, AI-answer listings; name, address, phone, hours as shown | Public pages; compare with `knowledge/brand-entity.md` | Mismatch with the entity facts; duplicate profiles; unclaimed profile |
| 10 | Marketplaces and app stores | Seller accounts, listings count, payout account, analytics access | Public search; founder shows seller dashboard | No payout set; no analytics; listings that do not match the catalog truth |
| 11 | Customer data and CRM | Where customers, leads and orders live: store customer list, spreadsheet, field-service tool, email list; counts only; consent state | Founder shows counts; export with headers only | Leads in more than one place; no dedupe; consent unknown |
| 12 | Payments and checkout | Providers, payout schedule, who owns the account, fees | Public fee page; founder shows settings (viewer) | Single owner; no backup admin |
| 13 | Reviews | Platforms, counts, rating, reply state | Public pages | No review ask running; unanswered negative reviews |
| 14 | Orders, inventory and shipping tools | Stock tool, carrier accounts, shipping labels, 3PL portal | Founder shows lists | Stock tracked in a spreadsheet nobody else can read; no reorder rule |
| 15 | Accounting and tax | Which tool; who has access (existence only; never open) | Ask who holds it | No access for a backup |
| 16 | Documents and policies | Terms, privacy policy, returns policy, contracts, quote and invoice templates; licences and insurance papers | Public pages; founder shares files | Privacy policy not matching tools in use |
| 17 | Brand and content assets | Logo files, photos, videos, fonts, content library, backlog | Founder points to the folder; list file names only | No originals; photos with unknown rights |
| 18 | AI tools and subscriptions | AI tools, plans, who pays, what they are connected to | Founder shows subscription list | Plans nobody uses; connected apps with send permission |
| 19 | Automations (see section 4) | Every automation that can send, post, publish or spend | Platform lists, section 4 | Any `unexplained` row |

From zero: most rows say "none exists yet". Check instead that each account that will exist is created on a business identity (business email, not a personal one), with the founder as owner and a backup admin named. Record "planned" accounts as rows with Last checked `-`.

## 4. Automation inventory and reconciliation

Automations that can send, post, publish or spend are the most expensive thing to miss. `[D-OBSERVED]`

- **Evidence:** Source business (a local mobile service business, 2026): emails the owner never sent were most likely sent by forgotten cloud scheduled tasks through an old mail permission; a pause covered one tool and not the other.

### 4.1 Where automations hide (check every one that applies)
- Scheduled or recurring tasks in any AI tool or agent platform (cloud routines, scheduled prompts, background agents).
- Email and SMS platform flows and campaigns (welcome, abandoned cart, win-back, review requests, newsletters).
- Social schedulers and cross-posting tools; auto-reply and auto-DM settings in each social inbox.
- Ad platform automated rules, auto-applied recommendations and budget scripts.
- Marketplace auto-listing, auto-relisting, repricing and auto-reply.
- Review auto-replies; review-request automation.
- Apps and integrations with send, post or publish permission (OAuth connected apps on the email account, social accounts, store, ad account, calendar).
- Workflow tools, webhooks, scripts and cron jobs; forms that send confirmation emails.
- Store flows: order, shipping, back-in-stock, restock alerts, discount codes that apply by rule.
- Phone: missed-call text-back, voicemail transcription forwarding, call forwarding.
- Code and CI jobs that deploy or publish.

### 4.2 Reconciliation steps
1. For each platform in the systems map, get **that platform's own list** of automations, scheduled tasks and connected apps. Save it (export or a dated screenshot) as `evidence/artefacts/d2/<platform>-automations-<date>.<ext>`.
2. Get the **sent and posted history for the last 30 days** from each channel (sent-mail folder, social post history, ad change history, marketplace listing changes). Save counts and sender names, not message bodies with customer data.
3. For every entry on a platform list or sender in a history, make one registry row: `| AUTO-001 | Name | Platform | Can (send/post/publish/spend) | Owner | Schedule | Scope | Off switch | Status (on/off/paused) | Last reconciled |`, then mark the entry:
   - **matched**: the founder or the AI knows what it is and who owns it. Owner is a person, not a tool.
   - **unexplained**: nobody can say what it is or who owns it. Owner `unknown`; Status as the platform shows it; Scope as far as visible. Tell the founder now with a card (recommendation: pause after D2, in D6 or earlier if it is sending to customers or spending). Do not change anything yet.
   - **registry-only**: the founder believes it exists but the platform does not list it. Ask once; then mark Status `off` with a note.
4. Compare the other direction: for every item in the registry, find it on the platform list. An item present in the registry and absent on the platform is `registry-only`.
5. Set `Last reconciled` to today (UTC) on every row you checked. An `on` row reconciled more than 7 days ago is an error in `verify`.
6. Write the result in the audit log: counts of matched, unexplained, registry-only per platform.

### 4.3 What a complete registry row needs
Name; platform; what it can do (send, post, publish, spend; list every one that applies); owner (a named person); schedule (cron text or "on trigger: <event>"); scope (which customers, which accounts, which budget cap); off switch (where exactly, and who can press it); status; last reconciled.

## 5. Who holds which login (without recording credentials)
For each row in the systems map record: holder (a role or name), backup admin (a role or name, or "none"), two-step sign-in state, whether the recovery email and phone are business-owned. Questions the AI asks, one at a time:
1. "Who signs in to [system] today?"
2. "If that person were away, who else could?"
3. "Does it use two-step sign-in?"
4. "Is the recovery email one the business owns?"
Backlog rows: any system with no backup admin, a personal recovery email, or a shared login.

## 6. Output checks (all must pass; also D2 exit check)
- [ ] Systems map has a row per category above (or "none exists").
- [ ] Registry reconciled against every platform's own list; the lists are saved as artefacts.
- [ ] No registry row has an `unknown` owner without a founder card raised and a backlog row.
- [ ] The audit log records "read-only: yes" for every look.
- [ ] Every system has a login holder and backup admin or a backlog row.
- [ ] No credential, token or personal customer data is in the repository (`node tools/privacy-guard.mjs` clean).
