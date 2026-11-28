# Reply library: service business (M10-R02)

For local service, service-area, B2B and professional service. Same rules as the e-commerce library: short, first person, one next step, no prices, advice, promises, appointment times or discounts unless approved in claims. Replies end with the one approved next step: `[next step: text or call this number / fill in this form / book here]`.

Library version: ____  Approved by: DEC-____  Content hash: ____

| Intent | Public comment reply | DM reply | Escalate? |
|---|---|---|---|
| SVC-01 Price question | "I do not send prices over comments. [next step]" | "Thanks for asking. Pricing depends on the details, so we quote after a short form: [form link]." | no |
| SVC-02 Availability or booking | "Thanks for asking! [next step]" | "Thanks for getting in touch. Our current wait for new jobs is about [approved response window or lead time, or 'we will confirm availability when you send the form']. The quickest way to start is: [form link]." | no |
| SVC-03 Where do you work / service area | "We serve [approved service-area list]. [next step]" | "We serve [approved service-area list]. If you are outside it, tell us where and we will tell you honestly if we can help." | no |
| SVC-04 Do you do [service] | "Thanks for asking! [next step]" if the service is in claims; otherwise no reply | If in claims: "Yes, we do [approved service name]. [next step]". If not in claims: "Thanks for asking. We have passed your question to the team and will reply within [response window]." | yes if not in claims or on the never-advertise list |
| SVC-05 Problem description or request for advice | "Thanks for sharing. We cannot diagnose over messages. [next step]" | "Sorry you are dealing with that. We cannot give advice without seeing it. The quickest way forward is: [form link]." | yes if safety is involved |
| SVC-06 Praise | "Thank you, that means a lot!" | none | no |
| SVC-07 Complaint, refund or dispute | none | holding line below | **yes: always** |
| SVC-08 Urgent or safety | none | "If anyone is in danger, call emergency services now. For us: [urgent contact route]." | **yes: always** |
| SVC-09 Existing customer: status or reschedule | none | "Thanks for getting in touch. We will check your job and reply within [response window]." | yes (founder or owner of the job) |
| SVC-10 Partner, supplier or sales pitch | none | "Thanks for your message. Please email [business email at example.com]." | yes |
| SVC-11 Anything not listed | none | "Thanks for your message. We have passed it to the team and will reply within [response window]." | yes |

## Holding line
"Thank you for telling us. We are looking into this now and will reply personally within [response window]."

## Rules
- Do not reply to a lead that is outside the service area or on the never-advertise list with enthusiasm; use the honest line.
- Public comment replies move to private channel in one line (M10-R06).
- At capacity, change SVC-02 to the approved waiting-list line and say so in the native auto-reply (M10-R12).
- A price said in a public comment is never approved; escalate.
