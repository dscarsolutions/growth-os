# Interview 04: Channels

**Purpose.** List every place customers and prospects reach the business or the business reaches them (own site, social, marketplaces, email, ads, listings, offline, partners), what is running, and what has been tried. This is a record of what exists; the asset audit (D2) verifies it. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home file.** `knowledge/discovery/04-channels.md`. Accounts and tools are verified into `knowledge/systems-map.md` in D2 (this file records the founder's account of them).

## Find first (read-only)
Open the website and note platform clues (page footer, page source generator tag), store, checkout, forms, chat widgets; list the social accounts you can find and their last post date and posting rhythm; search marketplaces for the brand name and key products; check the map profile; check the app store pages; look for an email sign-up form; look in the page source for analytics and ad tags (only names of tools present); check whether paid ads are visible in the public ad libraries of the major platforms. Report: "I can see [list]. What's missing, and what's inactive?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| CHN-01 | Channels in use: every place customers can reach or buy | The base list for the audit and measurement plan | `04-channels.md` | Partly |
| CHN-02 | Founder's belief about the best channel | A belief to test against data | `04-channels.md` | No |
| CHN-03 | Website or store status: platform, state (live, planned, none) | Decides M06 | `04-channels.md` | Yes |
| CHN-04 | Social accounts: platform, handle, posting rhythm, who posts | Content and account hygiene | `04-channels.md` | Yes |
| CHN-05 | Marketplaces and listings: where, count, state | M13 and the audit | `04-channels.md` | Yes |
| CHN-06 | Email and SMS: tool, list size, send rhythm, flows running | Lifecycle messaging and automation registry | `04-channels.md` | Partly |
| CHN-07 | Paid ads history: platforms, spend range, results, running now | Decides M14 gate and flags live spend | `04-channels.md` | Partly (ad libraries) |
| CHN-08 | Business listings and directories (map profile, directories, AI-answer listings) | M08 and M07 | `04-channels.md` | Yes |
| CHN-09 | Offline channels: markets, events, stores, referrals, word of mouth | Often the real source of sales | `04-channels.md` | No |
| CHN-10 | Partners, wholesale, stockists, affiliates, referral partners | M13 | `04-channels.md` | Partly |
| CHN-11 | Content produced and cadence: types, who makes it, backlog | M09 planning | `04-channels.md` | Partly |
| CHN-12 | Inbound contact paths: phone, form, DMs, email, chat; who answers; response time | Every path needs an end-to-end test (P1 gate) | `04-channels.md` | Partly |
| CHN-13 | Tracking in place: analytics, pixels, conversion events, source capture | Whether measurement exists at all | `04-channels.md` | Yes (page source), partly |
| CHN-14 | Channels ruled out and why | Avoids repeating rejected plays | `04-channels.md` | No |

## Questions

**Q1.** Ask: "Where can a customer reach or buy from you today? Website, store, marketplaces, social media, phone, markets, referrals?" (Show found items first.)
*Why:* "I'll build one list; it becomes our map for tracking and the audit." Fields: CHN-01.

**Q2.** Ask: "Which of those do you think brings the most customers?"
*Why:* "Founders' impressions of channels are often wrong, so I record yours and test it." Fields: CHN-02.

**Q3.** Ask: "What is your website or store built on, and is it live? (If none, is one planned?)"
*Why:* "It decides what I can set up myself and what you need to do." Fields: CHN-03. Skip if the platform was identified: ask "Is [platform] right, and who built it?" If none and not planned: `not applicable`; module M06 will be Off.
- *Branch e-commerce:* "Where is checkout and which payment methods?"

**Q4.** Ask: "Which social accounts do you use for the business? How often do you post, and who posts?"
*Why:* "So I know what exists and who has the login." Fields: CHN-04. Follow-up: "Are any run from a personal account?" Skip the list if found; confirm only.

**Q5.** Ask: "Do you sell or list on any marketplace or app store, such as an online marketplace for clothing, or an app store?"
*Why:* "Each one has its own rules, payout and data." Fields: CHN-05. Branches apparel/e-commerce: "Which ones, how many listings, and do you get paid out yet? Do you have the analytics access?" Others: skip if none found and confirmed.

**Q6.** Ask: "Do you send emails or texts to customers? Which tool, how big is the list, and does anything send automatically?"
*Why:* "Anything that sends by itself goes in a register with an off switch." Fields: CHN-06. Follow-ups: "Welcome series, abandoned cart, review requests, promotions?" "Who set them up?"

**Q7.** Ask: "Have you ever paid for ads? Where, roughly how much, and what happened? Is anything running now?"
*Why:* "Live spend must be on my list, and past results tell us what not to repeat." Fields: CHN-07. From zero: "Do you plan ads? With what budget?" Follow-up: "Did you track the sales from them?" Record spend as a range the founder states.

**Q8.** Ask: "Are you listed on maps or directories, or in any AI chat tool's business listings?"
*Why:* "Wrong facts there spread, so I'll check each against your record." Fields: CHN-08. Skip if not applicable (online-only, no location): record reason; still ask about AI-answer listings.

**Q9.** Ask: "Do you sell anywhere offline, such as markets, events, a shop, or by word of mouth and referrals?"
*Why:* "Offline sales often go unrecorded and are easy to undercount." Fields: CHN-09. Branch apparel: "Pop-ups, wholesale to shops, friends-and-family drops?"

**Q10.** Ask: "Do you work with any partners, shops that stock you, affiliates, or people who refer customers?"
*Why:* "Partners are a channel and a risk. I need to know the terms." Fields: CHN-10. Branch local service: "Property managers, builders, insurers, other trades?" Branch apparel: "Stockists, creators, ambassadors?" Skip: if none, record `not applicable`.

**Q11.** Ask: "What content do you make now (photos, video, posts, articles) and who makes it? Do you have a backlog?"
*Why:* "I'll plan content from what you can really produce." Fields: CHN-11. From zero: "What can you produce each week without strain?"

**Q12.** Ask: "How can a customer contact you, and who answers each? How fast do you reply, honestly?"
*Why:* "Every contact path will be tested end to end, and speed to reply decides many sales." Fields: CHN-12. Follow-ups: "Phone, text, form, DMs, email, chat?" "Do you miss calls? Do forms come to an inbox you check daily?" Local/service: "Do you have a number that rings when you're on a job?"

**Q13.** Ask: "Do you know if you have analytics or tracking on your site, such as visitor counts or ad pixels?"
*Why:* "Without it we can't tell what works. I may already see some in the page source; I'll check." Fields: CHN-13. If found: "I see [tools]. Do you know who set them up, and do you look at them?" Do not ask for logins.

**Q14.** Ask: "Is there a channel you decided against, and why?"
*Why:* "So I don't suggest it again unless the reason no longer applies." Fields: CHN-14.

## Adaptive rules
- From zero: most answers are plans. Record `planned` in the statement. Q7 and Q13 ask what is planned for launch day.
- If the founder is unsure about tools, do not press: the D2 audit finds them; mark `unknown`, owner AI (found in D2), fix-by the D2 date.
- E-commerce and apparel: always ask Q5 and Q6 fully; marketplace and email are usual sources.
- Local service: always ask Q8 fully; phone-led businesses ask Q12 follow-ups on missed calls.

## Read-back
> Here is what I have recorded about your channels. Correct anything wrong.
> - Where customers reach or buy: [CHN-01, CHN-09, CHN-10]. You think the best is [CHN-02].
> - Site or store: [CHN-03]. Social: [CHN-04]. Marketplaces: [CHN-05].
> - Email and text: [CHN-06]. Ads: [CHN-07]. Listings: [CHN-08].
> - Content: [CHN-11]. Contact paths and who answers: [CHN-12]. Tracking: [CHN-13]. Ruled out: [CHN-14].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA.
