# Adapters: crm

> **Optional and replaceable.** Module M12 states lead and customer record capabilities, never products. A spreadsheet is a complete answer for a small business. Move to a CRM-type tool only when a measured problem (lost leads, slow follow-up) justifies it through a tool value test (M16).
>
> **Provenance.** Every statement below is `[EXT]`: outside practice, not tested in the source business. Primary sources are in the Sources table. **Verify by: 2027-05-31.** Customer personal data stays in the system of record, never in the Growth OS repository.

## Capability map
| Capability (Growth OS) | Spreadsheet | CRM-type tools (for example HubSpot-type) | Field-service tools (quotes, jobs, invoices) | Store customer lists (e-commerce platform) |
|---|---|---|---|---|
| `[EXT]` One record per lead or customer with a unique ID | one row per person, an ID column | native contact object | native client record | native customer record |
| `[EXT]` Store first-touch source on the record | a Source column filled at creation; list allowed values in `knowledge/measurement-plan.md` | native source property plus custom properties | custom field or lead-source field | order tags or notes; custom field via app or code |
| `[EXT]` Lifecycle stages (new, contacted, quoted, won, lost, repeat) | a Stage column with fixed values | deal or lifecycle stages | job or quote status | order status and customer tags |
| `[EXT]` Obligations queue (promised follow-ups with due dates) | Due and Owner columns; sort by date | tasks and reminders | scheduled visits and follow-up reminders | tasks via app, or an external sheet |
| `[EXT]` Record consent and opt-out | Consent and Opt-out columns with date and source | native subscription and consent properties | notes or custom fields; confirm | marketing-consent field on the customer |
| `[EXT]` Import and export | CSV | CSV import and API | CSV and API where offered | CSV export and API |
| `[EXT]` Duplicate detection | sort and de-duplicate by email or phone in a copy | native duplicate management | client merge tools | merge customer where offered |
| `[EXT]` Link a conversation to the record | paste a conversation link, never the text | integrations with email and messaging | job notes and message log | order notes |
| `[EXT]` Report: leads by source, stage counts, time to first reply | pivot table | native reports | native reports or export | native reports and export |
| `[EXT]` Delete or anonymise on request | delete the row and any copies | native delete and GDPR delete tools where offered | client delete or archive; confirm retention duties | customer data erasure request tools where offered |

## Minimum record (any tool)
Lead or customer ID · created date · first-touch source (value from the allowed list) · channel · stage · last contact date · next action and due date · owner · consent status and date · value (if won). No health, financial or government ID data. `[EXT]` Data-minimisation principle in privacy law (see the privacy source below). **Verify by: 2027-05-31.**

## Sources
| Topic | Primary source |
|---|---|
| Google Sheets | https://developers.google.com/sheets and https://support.google.com/docs |
| HubSpot (as an example of a CRM-type tool) | https://developers.hubspot.com/docs and https://knowledge.hubspot.com |
| Field-service tools | the chosen vendor's help centre (for example Jobber or Housecall Pro help pages) |
| Store customer lists | the platform's help centre (see `adapters/site/README.md`) |
| Privacy law on deletion and access | GDPR Regulation (EU) 2016/679 on EUR-Lex, or the applicable national or state law; consult the regulator |

**Verify by: 2027-05-31.**
