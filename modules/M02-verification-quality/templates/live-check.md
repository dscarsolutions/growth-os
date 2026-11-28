# Live check record

Save as `evidence/artefacts/live-<date>-<slug>.md` and cite it in an EV row (state `published`).

- **Item:** <page, post, listing, email, ad>
- **Approved version (SHA, draft ID or content hash):** <value> · Approval: <DEC-xxxx>
- **Release time (UTC):** <timestamp>
- **Checked time (UTC, must be after release):** <timestamp>
- **Checked by (not the author):** <model/session or person>
- **URL or platform location fetched:** <URL>
- **How fetched:** <HTTP fetch of the live URL | platform view while signed out | platform API>
- **Compared to approved version by:** <exact text match of fields: ______ | content hash: ______>
- **Result:** <match | mismatch>
- **If mismatch, differences:** <list>
- **Anything injected by a platform, app or CDN (scripts, rewritten text, extra tags):** <none | list>
- **Raw capture saved at:** <path>

Rule: "scheduled", "queued" and "sent" are not published. A post that the platform rejected or altered is a mismatch.
