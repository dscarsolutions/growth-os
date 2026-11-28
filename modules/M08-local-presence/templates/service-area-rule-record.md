# Service area and address rule record (template)

Instance location: `knowledge/service-area-rule.md`. Founder approves (DEC id). Everything that publishes a place (site, structured data, profile, directories, ads, captions) follows it.

## 1. Address rule
- Do customers visit the business at an address? yes / no
- Rule: **published** (address shown) / **hidden** (service area only)
- Address never to be used in marketing (closed premises, home postal code, verification address): do not write the value here; write "held by the founder" and list which kinds exist.
- Forbidden actions: inventing a storefront; changing the verification address to gain rank; using a virtual office or mailbox.

## 2. Advertised service area
| Place | Basis (drive-time or radius from base) | Added on (DEC) |
|---|---|---|
Basis: the farthest place within which the business can serve profitably and reliably (state the drive-time limit).

## 3. Served but not advertised zone
| Place | Extra charge rule (how quoted; amount stays in M16, not public) | Added on (DEC) |
|---|---|---|
These places never appear in public text, structured data, profiles or ads.

## 4. Wording rules for place phrases (M05-R08)
- Allowed phrasing: "in the <primary market> area", "serving <list of places>".
- Forbidden phrasing: "only in <place>" (loses nearby places) and "<place> and surrounding areas" (implies coverage and no travel fee beyond the stated area), unless the business means exactly that.
- Primary market named first in titles and headings; other advertised places only in the list.

## 5. Tests and checks
| Check | Method | Last run |
|---|---|---|
| No farther place in any page text or structured data | built-output test (RI02) or manual search of live pages | |
| Profile service area equals section 2 | read the profile signed in; compare | |
| Directories show no farther place | citation audit | |
| No address property in structured data when hidden | structured data audit (M06) | |

## 6. Change log
| Date | Change | DEC | Surfaces updated (list) |
|---|---|---|---|
