# AI-assistant and map-app listing claim record (template)

Instance location: `knowledge/ai-listings.md`. One row per programme. Claim free listings early from approved facts only (M07-R02, R19). Never store credentials here.

| Programme (assistant, answer engine, map app, directory) | Official page read (name, URL, date) | Eligible? (yes / no / unknown, why) | Existing listing found? (duplicate, outdated?) | Verification method required (DNS record, sign-in, ID check, phone) | Claimed on (UTC date) | Account that owns it (role, not password) | Fields filled from truth file (list) | Edits blocked by? (ID check, review) | Insight metric available (mentions, views, clicks) | Last insight read (date, values) | Temporary verification records to remove (what, after what) | Founder approval (DEC) | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

## Steps
1. Read the programme's current official eligibility and verification pages. Record the date. If the programme has a regional or business-type limit, record it.
2. Search for existing listings of the business (signed out). Record duplicates and outdated facts.
3. If the founder has not approved claiming under their account, make a founder decision card: what is claimed, what it costs (usually nothing), what verification step the founder must do (for example an identity check), what the AI will do alone.
4. Fill only fields available in the truth file. Leave others empty rather than guess.
5. If verification needs a DNS record, the AI records the record name and purpose (not a secret) and a removal date. Remove the record after approval and ownership is confirmed, only on the founder's say.
6. Read insights monthly. Mentions are not visits (M07-R10): record mentions, views and clicks in separate rows in `metrics/readings.csv`.
7. Re-read the official page at each verify date.
