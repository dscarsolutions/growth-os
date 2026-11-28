# Reference implementations

Each folder has a stack-neutral `SPEC.md` (capability, inputs, outputs, rules, acceptance tests in words, how to do it on hosted platforms without code) and an `example/` with zero-dependency ESM (`.mjs`) and `node:test` tests (Node.js 20 or later). The example is one option, not a requirement. Run all tests with `node --test` from this folder. A skipped or todo test is a failure.

| ID | Capability | Module | Generalises (described generically) | Status |
|---|---|---|---|---|
| [RI01](RI01-truth-file-to-schema/SPEC.md) | One truth file generates entity and product schema, an AI-answer text file and a sitemap | M06 | A site's single business-data file that fed schema, answer text and sitemap | `[D-IMPLEMENTED]`; product branch tests only |
| [RI02](RI02-built-output-guard-tests/SPEC.md) | Guard checks on built output; missing build fails, never skips | M06, M02 | A site's built-output SEO and logic tests, with the silent-skip defect fixed | `[D-IMPLEMENTED]` |
| [RI03](RI03-environment-gated-indexing/SPEC.md) | Previews never indexed, tagged or sending real form data | M06, M03 | The site's environment switch for robots, tags and forms | `[D-IMPLEMENTED]` |
| [RI04](RI04-conversion-event-layer/SPEC.md) | Intent-named events, placements, dedupe IDs, no personal data | M03 | The site's contact-event tracking layer | `[D-IMPLEMENTED]`; purchase and cart tests only |
| [RI05](RI05-consent-by-region/SPEC.md) | Consent defaults by region; policy matches what runs | M05, M03 | The site's consent module and its region design | `[D-IMPLEMENTED]`; example region table, not legal advice |
| [RI06](RI06-honest-form-signed-delivery/SPEC.md) | Success only with a server receipt; signed, idempotent delivery with source | M06, M12 | The site's inquiry form and its signed function into the CRM | `[D-IMPLEMENTED]` |
| [RI07](RI07-attribution-classes/SPEC.md) | Verified, entered and customer-said classes never merged; unknown never zero | M03, M12 | The CRM's attribution and intake domain logic | `[D-IMPLEMENTED]` |
| [RI08](RI08-message-caps-quiet-hours/SPEC.md) | Frequency caps, quiet hours, no fake sent state | M10 | The CRM's message-action and follow-up logic | `[D-IMPLEMENTED]` |
| [RI09](RI09-compliant-review-ask/SPEC.md) | One review ask per order or job, no incentive, no scripted text | M11 | The CRM's review-ask logic | `[D-IMPLEMENTED]` |
| [RI10](RI10-lead-customer-lifecycle/SPEC.md) | Prospect vs customer, close reasons, self-qualifying intake | M12 | The CRM's lead and intake domain logic | `[D-IMPLEMENTED]` |

RI11 to RI14 (ledger lint and privacy guard, safety gate, verification blocks runner, walk test and stale report) are specified separately.
