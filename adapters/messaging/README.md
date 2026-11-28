# Adapters: messaging

> **Optional and replaceable.** Module M10 (and M11 for review requests) states messaging capabilities, never products. This file shows how common email, SMS, helpdesk, social inbox and WhatsApp options deliver each capability.
>
> **Provenance.** Every statement below is `[EXT]`: outside practice, not tested in the source business. Primary sources are in the Sources table. **Verify by: 2027-05-31.** Messaging law differs by country and channel; the approved rule for each region is recorded in `knowledge/customer-messaging.md` from an official source, not from this file. Anything that sends automatically goes in `knowledge/automation-registry.md`.

## Capability map
| Capability (Growth OS) | Email tools (newsletter, flow or store email) | SMS tools | Helpdesk or shared inbox | Native social inboxes (Instagram, Facebook, TikTok) | WhatsApp Business |
|---|---|---|---|---|---|
| `[EXT]` Native auto-reply or away message | autoresponder on a form or address | auto-reply to inbound keywords | auto-acknowledgement with ticket number | saved replies and instant or away messages in the platform's business inbox | greeting and away messages in the Business app |
| `[EXT]` Reply library (saved templates with variables) | templates | templates | macros or canned replies | saved replies / quick replies | quick replies; message templates for outbound (platform-approved) |
| `[EXT]` Transactional messages (order, shipping, booking) | usually sent by the store or booking tool; keep separate from marketing | transactional sender or the store's native option | n/a | n/a | approved utility templates on the Business Platform |
| `[EXT]` Lifecycle messages (welcome, abandoned cart, review request) | flows or automations | automations (consent rules are stricter) | n/a | n/a | approved templates and opt-in required |
| `[EXT]` Opt-in, opt-out and suppression honoured | unsubscribe link and suppression list | STOP keyword handling and consent records | n/a | follow platform messaging windows | opt-in recorded; platform policy limits business-initiated messages |
| `[EXT]` Daily caps and quiet hours | send-time settings and frequency caps | quiet-hours setting where offered; otherwise schedule | working hours settings | n/a | n/a: apply your own caps in the process |
| `[EXT]` Authentication of the sending domain | SPF, DKIM, DMARC on the sending domain (provider documentation) | sender registration where the country requires it | same as email | n/a | verified business profile |
| `[EXT]` Log a conversation against the lead or customer | integration with the CRM or the store | integration | native ticket history | export or an integration | export chat or an integration |
| `[EXT]` Export history for reconciliation | CSV or API | CSV or API | CSV or API | platform data download | chat export per conversation |
| `[EXT]` Escalate to a human | route to a monitored address | route to a monitored number | assignment and priority | handover to the page admin | hand over to a person on the Business app |

## Rules that sit above any tool (Growth OS)
- One home for reply text: `knowledge/customer-messaging.md`. Tools hold copies; the file is the source.
- Marketing and cold messages need the founder's approval by default; transactional and approved lifecycle templates may run per the authority matrix.
- Never use purchased lists. Never gate review requests by sentiment. Record opt-outs in the system of record.
- Weekly: compare each tool's sent history with the registry and the records.

## Sources
| Topic | Primary source |
|---|---|
| WhatsApp Business Platform | https://developers.facebook.com/docs/whatsapp |
| WhatsApp Business | https://business.whatsapp.com |
| Meta Business Help (inbox, saved replies) | https://www.facebook.com/business/help |
| US email rules (CAN-SPAM) | https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business |
| Gmail sender requirements | https://support.google.com/a/answer/81126 |
| EU rules on direct marketing and cookies | EU ePrivacy Directive (2002/58/EC) and GDPR (Regulation (EU) 2016/679), EUR-Lex; consult the national regulator |
| US text messages | US Telephone Consumer Protection Act and the FCC's rules (fcc.gov); consult counsel |
| Helpdesk and email tools | the chosen vendor's help centre and deliverability documentation |

**Verify by: 2027-05-31.**
