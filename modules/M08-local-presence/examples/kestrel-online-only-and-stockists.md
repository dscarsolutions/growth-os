# Worked example: Kestrel Apparel handles M08 as an online-only brand

*Synthetic example.* Kestrel Apparel is an online clothing brand run from a founder's home, fulfilled by a partner warehouse. It sells through its own store and one marketplace. Domain `example.com`.

## 1. Activation decision (D5)
Questions answered from the interview and audit:
- Do customers visit a place? No (home office; warehouse is not open to the public).
- Does it travel to customers? No.
- Pop-ups or events? None yet.
- Retail stockists? None yet.
- Existing profiles or listings? None. A directory entry lists the founder's home postal code (found in the audit).

Outcome: **M08 Off: online-only.** The row in `plan/activation.md`: `M08 | Off | - | online-only; no location or service area; review when a shop, regular staffed pop-ups or local services start`.

Actions that still follow:
- The directory entry with the home postal code goes to M05 as an S1 finding (private identifier) and is removed (the founder approves; recheck after 3 weeks).
- Surface scan: no public text says "visit us", "near me" or "our store"; the structured data has no address property (the truth file says the address is not public).
- The founder asked: "Should I create a Google profile so people can find us locally?" The AI answers from M08-R08 and R11: a profile requires a staffed place customers can visit, or a service area; a home office with no customer visits and a partner warehouse do not qualify; creating one risks suspension. The founder agrees.

## 2. Six months later: a pop-up and two stockists
Activation review trigger fires (a stockist agreement signed). Outcome: **On: pop-up and stockist path** (record updated; DEC-0044).

Rules applied:
- No business profile for the weekend market stall (temporary, no staffed hours of its own: R11).
- `templates/stockist-and-popup-sheet.md`:
| Stockist | Address and URL | Products | Brand listed by full name? | Source code |
|---|---|---|---|---|
| Northside Outfitters | as published by the stockist | hoodies | yes (checked) | STK-NORTH |
| Harbor Street Goods | as published by the stockist | base layers | no ("Kestrel" only) | STK-HARBOR |
- The brand site gets a stockist directory page and a pop-up page with dates and place. The pop-up page lists the market's name, address and hours as the organiser published them; structured data for the event is added only after reading the current event documentation (R11).
- The AI sends each stockist a short note: use the full name "Kestrel Apparel", link to the site, use the approved description; the second stockist updates its page after two weeks (rechecked).
- Source codes (M03) track sales per stockist and per event. After the first pop-up: 41 units sold, contribution per event computed with M16; the founder keeps the market for next season only if the contribution beats the cost of the stall and the founder's hours.

## 3. What does not change
Structured data still has no address; the truth file still says "address not public"; no profile exists for the warehouse; claims about the stockists use their own published wording only (M05).

## What to copy
An explicit Off with reasons and review triggers; no fake profile; stockists carry the brand with their own listings; pop-up details published on the brand site; check eligibility before assuming a temporary place qualifies.
