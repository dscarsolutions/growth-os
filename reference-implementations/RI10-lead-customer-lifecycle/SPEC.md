# RI10 — Lead and customer lifecycle

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M12 Leads and customers](../../modules/M12-leads-customers/MODULE.md).
**Example:** `example/lifecycle.mjs`, tests in `example/lifecycle.test.mjs`.

## Capability
Two populations kept apart. A prospect (enquiry, lead) moves through stages. It becomes a customer only when committed work exists (an order, job, deal or subscription). A prospect is closed only with a reason. Intake questions let the enquirer self-qualify.

## When to use
Every business. For e-commerce, the order is the commitment, and anonymous visitors who never submit anything are not prospects. For service, B2B and SaaS, use quote, job, deal or subscription as the commitment.

## Inputs
Prospect (id, source, created time); transitions with time, reason or commitment; intake answers and criteria.

## Outputs
Updated record with a log; counts per stage, customers, and closes by reason; intake fit (`fit`, `not_fit`, `unclear`) with open questions.

## Rules
1. Prospect stages: new, contacted, qualified, quoted, closed. Allowed moves are listed; skipping is refused (new cannot become a customer).
2. `converted` requires a commitment with a type and an ID. A quote is not a commitment.
3. Closing requires a reason from a fixed list: no_response, price, timing, went_elsewhere, not_a_fit, out_of_area, duplicate, spam, withdrew.
4. A closed prospect may reopen; the old reason is removed from the active record and remains in the log.
5. Customers are not prospects; later work is added as commitments.
6. The source from RI07 is copied to the customer at conversion.
7. Reports count prospects and customers separately; a lead-to-customer rate is `null` when there are no prospects.
8. Intake has required and optional questions; a deal-breaker answer returns `not_fit` immediately with the reason and a polite next step.

## Edge cases
- Returning customer enquires again: create a new prospect linked to the customer; it is not a new customer.
- Marketplace order: it arrives already committed; create the customer at order.
- No answer to intake: `unclear`, ask the missing questions, do not guess.

## Acceptance tests (in words)
1. A new enquiry is a prospect with a source; no source is refused.
2. Conversion without a commitment, or with a quote, is refused; with a job it creates a customer that keeps the source.
3. Skipping stages is refused.
4. Closing without a valid reason is refused; closes are counted by reason.
5. Reopening clears the active close reason.
6. Customers cannot take prospect stages and can gain commitments without duplicates.
7. Intake returns fit, not fit or unclear with the missing questions.

## Implement on hosted platforms without code
1. In the CRM, make "Lead" and "Customer" separate record types or a required stage field; make "Close reason" a required dropdown when a lead is closed.
2. Create the customer automatically only from a paid order, scheduled job or signed deal, never from a form.
3. Add intake questions to the form with an automatic reply for deal-breaker answers.
4. Build the weekly view with leads by stage, customers, and closed by reason (M12).
