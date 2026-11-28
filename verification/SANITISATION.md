# Sanitisation: keeping business data where it belongs

## Framework repository
- Contains method only. No business's names, customers, prices, revenue, towns, phone numbers, domains, account IDs, internal system names or record IDs, including the source business.
- Evidence statements are anonymised aggregates: "Source business (a local mobile service business, 2026): …". Counts and ratios are allowed; identifying dates, places and names are not.
- Examples are synthetic (Kestrel Apparel, Harbor Lane Plumbing, Ledgerline; `example.com`; phone numbers 555-0100 to 555-0199) or sanitised and labelled.
- Before every release: `node tools/privacy-guard.mjs .` and the maintainer's private denylist scan, plus an independent review against this page.

## Instance repositories
- One private repository per business. Never mix two businesses in one repository, and never copy one instance's files into another.
- No credentials, card data, government IDs or customers' personal data in any file, artefact or commit message. Customer records live in the business's CRM or store, not in Git. Git history keeps what was deleted, so the guard runs **before** every push (`node tools/privacy-guard.mjs --install-hook`). `[D-OBSERVED]` Source business (a local mobile service business, 2026): a customer identifier committed once stayed in the record's history permanently, so that history could never be shared.
- The business's own public phone, email and domain go in `.growth-os/privacy-allow.txt`.
- Framework feedback sent from an instance to the maintainer is anonymised by the instance's AI first.
