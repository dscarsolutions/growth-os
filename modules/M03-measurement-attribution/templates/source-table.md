# Source table (fixed, no inference)

A source is assigned only from data in the record. If the data does not say, the source is **Unknown**. New sources are added by a ledger row. Keep the three classes in separate columns on every order and lead.

## Classes
| Class | Meaning | Set by | Examples |
|---|---|---|---|
| Verified | Tracked automatically | Tags, click IDs, platform order attribution, marketplace channel | UTM on the landing session, ad click ID, order channel from the store |
| Entered | Typed by staff or the founder when creating the record | A person | "Walk-in referred by supplier", "Phone call from a flyer" |
| Customer-said | The customer's own answer | Survey or form question | "Instagram", "a friend", "ChatGPT" |

Record columns: `verified_source`, `entered_source`, `customer_said_source`, `channel`. Any may be empty. Never copy one class into another. Unknown share = records with all three empty ÷ all records.

## Source values and how each is recognised
| Source | Verified when | Customer-said answer maps here |
|---|---|---|
| Organic search | Referrer is a search engine and no paid click ID | "Google", "searched" |
| Paid search | `utm_medium=cpc` or ad click ID | "Google ad" |
| Organic social | `utm_medium=social-organic` or social referrer without paid parameters | "Instagram", "TikTok", "saw a post" |
| Paid social | `utm_medium=social-paid` or social ad click ID | "Facebook ad" |
| Email | `utm_medium=email` | "your email" |
| SMS | `utm_medium=sms` | "your text" |
| Influencer or affiliate | `utm_medium=influencer` or a creator code the customer wanted anyway (discount) | "creator name" |
| Partner or referral | `utm_medium=partner` or partner referrer | "recommended by <partner>" |
| AI answer tool | Referrer or `utm_source` matches the AI referrer list below | "ChatGPT", "Perplexity", "an AI told me", "Gemini" |
| Map or directory listing | `utm_medium=listing` | "Google Maps", "directory" |
| Marketplace | Order channel is the marketplace | "Etsy", "Amazon" |
| Repeat customer | Customer record already had a prior order or job | "bought before" |
| Wholesale or B2B | Order channel is wholesale | |
| Offline or word of mouth | Never Verified (no tracking) | "friend", "saw you in person", "event" |
| Direct | Verified only when no referrer, no UTM and no click ID (low confidence; report apart) | "typed your site" |
| Unknown | No data in any class | |

## AI referrer list (check against your own data every quarter)
| Referrer domain or `utm_source` value | Source |
|---|---|
| <domain seen in your analytics, e.g. chat.example-ai.com> | AI answer tool |
| <add each domain you observe> | AI answer tool |

Do not copy a list from a tool or a blog without confirming each domain in your own data. Referrer values change.

## Channel (how they reached you) — separate field
web order · form · call · text · DM · email · marketplace order · wholesale order · pop-up or in person · other (type)

## Rules
- No inference from timing, content or a guess.
- Platform-reported conversions from different platforms are never added together.
- Report each class and Unknown beside every count.
