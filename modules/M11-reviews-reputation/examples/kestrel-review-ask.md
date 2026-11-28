# Worked example: Kestrel Apparel builds the review ask (M11)

*Synthetic example.* Kestrel Apparel is an online clothing brand, 60 orders a month, 3 brand reviews on a third-party review site and a product-review app on the store with 11 product reviews. Main constraint: demand. A named competitor shows 480 reviews.

1. **Platforms and policy (R05 to R11).** Two destinations: product reviews on the store, one brand platform. The AI reads each platform's business guidelines and fills the policy checklist. Finding: the brand platform forbids incentives and wants invitations sent via its invitation tool or a direct link; the product-review app allows photo reviews but not rewards. Design: no incentives anywhere.
2. **Baseline.** Brand platform: 3 reviews, rating 4.7 (read from the public page, date recorded). Competitor: 480. Gap noted (M11-R01).
3. **Timing.** Delivery confirmed by the carrier plus 7 days (a starting value) for knitwear. Test later through a change brief.
4. **Wording.** Template `review-ask-email.md` used unchanged except the product name. Banned-word search passes. The founder approves version h-3c7e (DEC-0030). The post-purchase flow (care tips at +2 days, ask at delivery + 7 days) is added to the registry as AUTO-007.
5. **First week.** 14 eligible orders; 14 asks sent; 0 delayed; send rate 100%. One customer had an open complaint (late parcel): her ask was delayed until the issue was resolved, then sent with the same wording (not skipped).
6. **Negative review.** A 2-star review: "Sleeves too short." The AI drafts the clear-complaint reply and gives the founder a decision card. The founder approves; reply posted; the customer is offered an exchange privately. No offer is made for changing the review.
7. **Month 1 read.** Eligible 58, asks 58, reviews 6, response rate 10.3%, review rate 10.3%, brand platform count 3 to 7. Competitor 480; at this rate the gap closes slowly, so a timing test is proposed: delivery + 3 days versus delivery + 7 days for 8 weeks (change brief CHG-0009, metric response rate, pass rule: at least 3 points higher over 200 asks per arm).
8. **Proof (HYP).** A fit-testing note ("sizes tested on 10 people, measurements in the size guide") enters the proof library with source, permission and claim id; it passes the claims check. A customer photo is held until the written permission arrives.

What this shows: asks counted, not just reviews; same wording for everyone; delay-not-skip on complaints; a competitor gap treated as the benchmark; replies without offers.
