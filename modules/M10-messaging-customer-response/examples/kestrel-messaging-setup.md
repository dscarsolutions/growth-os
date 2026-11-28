# Worked example: Kestrel Apparel sets up messaging (M10)

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand with one founder, 40 products and a store platform that sends default order emails. Main constraint: demand, with sell-outs on three products (inventory secondary).

1. **Inbox and native replies (M10-R01, R04).** The founder reads one shared mailbox and the Instagram business inbox. The AI switches on Instagram's instant reply with Version A text ("Thanks for messaging Kestrel Apparel! We reply within 1 business day. For sizing and shipping, our guides are here: example.com/help ..."). Test from a test account: received in under a minute. Recorded.
2. **Reply library (M10-R02).** No history, so the AI uses the 12 e-commerce intents. The sizing reply needs a size guide link; the guide page does not exist yet, so ECOM-01 is marked "blocked until /size-guide exists" and the escalate path applies. The founder approves the library (DEC-0021, content hash h-91ab).
3. **Authority matrix (M10-R13, R16).** Inverted e-commerce default: confirmation, shipping, delay and refund emails AUTO; cart (max 2), post-purchase, back-in-stock AUTO after wording approval; broadcasts, discounts, complaints APPROVE. Recorded as DEC-0022.
4. **Transactional messages.** The AI places a real test order. Results: confirmation received in 40 seconds; shipping email had `{{carrier}}` unfilled because the label was created manually. Fix: use the fallback "our carrier"; re-test. Test report stored as EV-0014.
5. **Consent (M10-R17 to R19).** Checkout marketing checkbox was pre-ticked by the theme default; the founder unticks it. The AI runs the unsubscribe test. SMS marketing is not used (cash constraint; per-message cost and registration), so DEC-0023 records "SMS marketing off".
6. **Cart flow (M10-R10, R16).** Two emails (1 hour, 24 hours), stop on purchase or reply, caps from the flow spec, quiet hours not applicable to email. A change brief CHG-0004 sets: metric recovered orders attributed (verified link source), baseline `not-measured` (new flow), window 28 days, pass rule 5 recovered orders or more, fail rule under 2 or opt-out above 0.5% per send.
7. **Back-in-stock.** Added for the 3 sold-out products: only people who asked; one email per request; no ship-date promise.
8. **Read-back after 28 days (illustrative synthetic numbers).** Cart flow: 140 sends, 9 recovered orders (verified source), opt-outs 0.4% per send, complaints 0 reports: pass. Recorded in READBACK.md; label_result LOCAL-OBSERVED because of the small sample.
9. **Daily pass.** 15 minutes using the inbox-pass prompt; median first reply 6.2 hours in week 2 against a 24-hour target; one complaint escalated with a founder card and answered the same day.

What this shows: native first, library from real intents, inverted defaults for a store, consent checked before flows, a test order that found a placeholder bug, and a flow read back against a brief.
