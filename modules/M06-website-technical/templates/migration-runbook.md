# Migration runbook (template)

Instance location: `projects/<id>-migration/RUNBOOK.md`. Fill before the cutover. A migration without every section filled does not start.

## 1. Scope
- From (platform, domain, hosting) → To:
- Cutover date and time (weekday morning, founder reachable), rollback decision deadline:
- Roles: who changes DNS, who watches, who decides rollback (founder):

## 2. DNS export (before any change)
| Record type | Name | Value | TTL | Purpose (site, email, verification, other) |
|---|---|---|---|---|
- Export file saved to `evidence/artefacts/migration-<id>/dns-before.txt`; EV row id:
- Registrar login holder; DNS host login holder:
- Email records (MX, SPF, DKIM, DMARC) listed and marked "must not change":
- Third-party verification records (search, analytics, business profile, marketplace): listed and kept.

## 3. DNSSEC check
- Is DNSSEC enabled at the registrar? yes / no (how checked):
- If yes: the plan so validation does not break during the move (for example: do not change name servers until the new host supports the same signing, or disable DNSSEC at the registrar and wait for the old DS record's TTL before changing, then re-enable). Decision recorded:
- Who executes and in what order:

## 4. Redirect map
Sources of old URLs: old sitemap, analytics landing pages (12 months), search console pages, backlink export, marketplace and ad destination URLs.
| Old URL | New URL | Type (301) | Tested (date, result) |
|---|---|---|---|
- Pages with no equivalent: redirect to the closest category or return 410, with the reason.
- Query-string and trailing-slash cases tested:

## 5. Pre-cutover checklist
- [ ] New site passes the release checklist on the non-production copy
- [ ] Non-production copy is noindex (R03); the production switch is documented
- [ ] Redirect map tested on the copy (every row)
- [ ] Forms tested end to end (form test record)
- [ ] Analytics and events verified (M03); consent decision implemented (M05)
- [ ] Product feed and structured data validated
- [ ] TTL lowered 24 hours before cutover (if the DNS host allows)
- [ ] Old platform will stay available for at least 14 days after cutover
- [ ] Founder approval of the exact version (DEC id, hash or draft id)

## 6. Rollback
- Trigger: any post-launch checklist item failing for 4 hours without a fix, or a founder instruction.
- Steps (exact): restore DNS records from `dns-before.txt`; confirm old site serves; re-enable old forms; pause new automations; announce.
- Rollback tested on the copy? yes / no (date):
- Time to roll back (estimate and measured):

## 7. Cutover steps (numbered, exact)
1.
2.
3.

## 8. Post-launch checklist (run immediately, at 4 hours, at 24 hours, at 72 hours)
| Check | T+0 | T+4h | T+24h | T+72h |
|---|---|---|---|---|
| Home, 5 key pages and checkout return 200 | | | | |
| Old URLs redirect (sample of 20) | | | | |
| robots and sitemap are the production versions | | | | |
| Canonical and structured data correct on 3 pages | | | | |
| Forms deliver (test submission found at the destination) | | | | |
| Test order and refund complete | | | | |
| Email still delivers (send and receive test) | | | | |
| Consent defaults work (test one EU and one US region setting) | | | | |
| Analytics events arrive (M03) | | | | |
| Search Console and Bing: sitemap resubmitted, no new errors | | | | |
| Rankings and traffic within guard thresholds (M04) | | | | |
| Error log: 404 and 5xx counts | | | | |

## 9. Close
- Evidence rows (EV ids), live-check timestamp, lessons, date the old platform is switched off (after at least 14 days and a founder decision).
