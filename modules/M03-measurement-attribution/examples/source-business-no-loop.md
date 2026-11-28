# Example — ten weeks of marketing with no closed loop

*Example from the source business (sanitised).* Source business: a local mobile service business, 2026.

## What was built
Over about ten weeks the business built a website with search optimisation, a contact-tap event layer, a cookie consent panel, an advertising tag, social content workflows and a customer system with source fields.

## What the audit found when it tried to prove any of it worked
| Piece | State |
|---|---|
| Contact form | Never tested on the live domain; not connected to the customer system |
| Contact-tap events | Fired in the page but reported nowhere (analytics ID empty, conversion labels empty) |
| Advertising tag | Live with no conversion actions; loaded only after the visitor accepted the consent panel |
| Analytics property | None existed |
| Customer-system source fields | Existed; nothing filled them |
| Lead sources | 79% of 192 leads had no source |
| Visit counter | A cookieless counter was live but had not been read for weeks (browser session signed out) |

Consequence: after about ten weeks of work, no mechanism (search changes, social content, listing changes) could be shown to produce leads. Several before-and-after statements had been written before any measurement window closed.

## What the data did show
- Repeat customers were the largest traceable source: 20 of 41 finished jobs (49%).
- Among new customers, search was the top named source: 16 leads, 5 converted. The channel the founder believed in most converted 1 of 9.
- Social overall: 14 to 15 leads and 1 to 3 jobs.
These numbers came from the customer-said class only; the Verified class was empty.

## Lessons carried into the framework
1. Build and test the loop first (M03-R01, M03-R21).
2. A tag without conversion actions measures nothing (M03-R03).
3. Store the first channel at record creation (M03-R04).
4. Keep three classes and an Unknown row (M03-R05).
5. Do not ask the customer to type a code word (M03-R07).
6. Do not write before-and-after claims until the window closes (M03-R20).
7. Do not run recurring monitors in a personal browser (M03-R18).
