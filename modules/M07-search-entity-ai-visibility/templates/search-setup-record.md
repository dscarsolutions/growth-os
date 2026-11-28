# Search setup record (template)

Instance location: `knowledge/search-setup.md`. Proof that each search property is verified. Never store credentials.

## 1. Properties
| Engine | Property type (domain / URL prefix) | Verified on (UTC) | Method (DNS record, file, tag, import) | Owner role and account holder | Sitemap submitted (URL, date) | Sitemap status (read date) | Evidence (EV id, export or screenshot) |
|---|---|---|---|---|---|---|---|
| Google Search Console | | | | | | | |
| Bing Webmaster Tools | | | | | | | |

## 2. Crawler decision table (M07-R16)
| Crawler (user agent) | Provider and documented purpose (search / answers / training) | Docs page read (date) | Decision (allow / disallow) | Reason | In robots file? | Verified by fetching robots (date) |
|---|---|---|---|---|---|---|
| Googlebot | | | allow | | | |
| Bingbot | | | allow | | | |

## 3. Checks after launch
- [ ] Robots file on production allows crawling and lists the sitemap
- [ ] Preview and staging hostnames are noindex (M06-R03)
- [ ] Sitemap contains only indexable canonical live URLs
- [ ] Page indexing report read; list of "not indexed" reasons for key pages
- [ ] Performance report exported (3 months where available) to `evidence/artefacts/`
- [ ] IndexNow considered (M07-R17): yes/no and why
- [ ] Merchant Center account linked and website claimed (stores): yes/no/n/a

## 4. Monthly read
| Month | Clicks | Impressions | Avg position (brand) | Pages indexed / sitemap | Notes |
|---|---|---|---|---|---|
