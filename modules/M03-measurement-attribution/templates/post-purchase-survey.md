# Post-purchase survey (customer-said source)

One optional question on the order confirmation page, or in the first confirmation email. Never required. Answer is stored as `customer_said_source` on the order and the customer record. It is never merged into the Verified column.

## Question text (verbatim)
**How did you first hear about us?**

Choices (one tap), in a fixed order, matching the source table:
- Search (Google, Bing, other)
- Instagram
- TikTok
- Facebook
- YouTube or another video site
- A friend or family member
- A creator or influencer (type the name, optional)
- An AI tool (ChatGPT, Perplexity, Gemini or similar)
- Email or text from you
- A shop, event or in person
- Press or a blog
- Other (type)
- Prefer not to say

## Rules
- Optional; a skipped answer leaves the field empty (Unknown unless Verified data exists).
- Do not offer a discount for answering.
- Do not ask for personal data in the answer.
- Randomise nothing; keep the order stable so weeks are comparable.
- Map each choice to a row of `source-table.md`; "Other" is read weekly and, if a value repeats 5 or more times, proposed as a new source by decision row.
- Lead-based version: ask the same question on the first call script, the form (optional dropdown) and the first message reply: "How did you hear about us?" Save the answer as Customer-said.

## Reporting
Customer-said response rate = answers ÷ orders. Read the answers as a floor of what real customers name, next to the Verified class. Never add the two.
