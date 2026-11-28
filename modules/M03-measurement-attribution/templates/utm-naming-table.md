# UTM naming table

Record this table as a rule row in the ledger. Rules: lowercase, hyphens not spaces, fixed values only, no personal data. Never tag links on your own site that point to your own site (it resets the source). Every link you control gets all three of `utm_source`, `utm_medium`, `utm_campaign`.

Link pattern: `https://example.com/page?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>&utm_content=<optional creative>`

## Allowed `utm_medium` values
| Medium | Use for |
|---|---|
| email | Newsletters and flows |
| sms | Text messages |
| social-organic | Unpaid posts, bio links |
| social-paid | Paid social ads |
| cpc | Paid search ads |
| display | Display or video ads |
| influencer | Creator or affiliate links |
| partner | Partner, stockist or referral links |
| qr | Printed material, packaging, signs |
| marketplace | Links from a marketplace listing to your site |
| listing | Map or directory profile links |
| path-test | Path tests only (excluded from reports) |

## Allowed `utm_source` values
Use the platform or partner name in lowercase: `instagram`, `tiktok`, `facebook`, `youtube`, `pinterest`, `google`, `bing`, `newsletter`, `<creator-handle>`, `<partner-name>`, `packaging`, `flyer`. New values need a row here.

## `utm_campaign` pattern
`<yyyymm>-<short-name>` for example `202703-spring-launch`. One campaign name per promotion. Keep a register:

| Campaign | Start | End | Channel(s) | Owner | Change brief (M04) |
|---|---|---|---|---|---|

## Fixed link examples
| Where | Link |
|---|---|
| Instagram bio | `https://kestrel.example.com/?utm_source=instagram&utm_medium=social-organic&utm_campaign=202703-bio` |
| Welcome email | `https://kestrel.example.com/?utm_source=newsletter&utm_medium=email&utm_campaign=202703-welcome` |
| Map profile website link | `https://harborlane.example.com/?utm_source=google&utm_medium=listing&utm_campaign=202703-profile` |
| Packaging QR | `https://kestrel.example.com/thanks?utm_source=packaging&utm_medium=qr&utm_campaign=202703-insert` |

## Checks
- [ ] Audit 10 live links monthly against this table; 0 off-convention.
- [ ] No tags on internal links.
- [ ] Ad platform auto-tagging does not conflict with the manual tags (see `adapters/ads/README.md`).
