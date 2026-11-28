# Entity and sameAs checklist (template)

Instance location: `knowledge/entity-checklist.md`. The profile table feeds `knowledge/brand-entity.md` section 4 and the `sameAs` list in structured data (M07-R03 is an experiment: run it through a change brief).

## 1. Official profile list (only profiles the business owns)
| Platform | URL | Name shown | Description matches truth file? | Logo matches? | Contact matches? | Owner login held by | In `sameAs`? |
|---|---|---|---|---|---|---|---|

## 2. Consistency checks
- [ ] Brand name, spelling and capitalisation identical across all profiles
- [ ] One approved description (short and long) used everywhere; no profile carries older wording
- [ ] Same logo file used on every profile
- [ ] Website URL on every profile is the production home page (no tracking-laden or old domain)
- [ ] Contact route identical (phone, email, form)
- [ ] Address shown only if the truth file says it is public
- [ ] No profile for a former name or an abandoned account left public (archive or claim and mark)
- [ ] Marketplace stores link back to the website and use the same brand name

## 3. Structured data
- [ ] Organization node has a stable `@id`, name, logo, url, `sameAs`
- [ ] `sameAs` values equal the profile list (no extras, no missing)
- [ ] No `sameAs` entry for a page the business does not own
- [ ] Validator output attached (M06 structured data audit prompt)

## 4. Knowledge-source check
- [ ] Business registry entry matches the truth file (name, address if public)
- [ ] A Wikidata or encyclopaedic entry exists only if the notability rules of that site are met; do not create one otherwise
- [ ] Directory and data-aggregator listings reconciled (M08 if local)

## 5. Change brief
Fill a change brief (CHG id) for the `sameAs` addition: metric (brand-query position and AI-panel accuracy), baseline (28 days), window (8 weeks), pass rule from M07-R03.
