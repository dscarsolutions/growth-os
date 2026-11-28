# Ads gate checklist

Complete before any paid spend or restart. One copy per platform. Every line needs an export, a debug-view result or a dated record; "I believe" is a fail.

```
Platform:                       Date (UTC):          Completed by (AI):
Founder approval of the gate result: DEC-xxxx

A. MEASUREMENT (all models) - all must be PASS
A1. One real or test purchase or lead traced from ad click to the recorded sale or lead
    with the source captured automatically.  PASS / FAIL   Evidence: EV-
A2. Deepest conversion event verified in the platform's test or debug view
    (browser event, server event, shared event ID, no duplicates).  PASS / FAIL   Evidence: EV-
A3. Consent state respected before ad tags fire (M05, RI05).  PASS / FAIL / not required in region
A4. Every new order or lead gets a source class (M03).  PASS / FAIL
A5. Attribution window of the platform recorded: click ___ view ___  (read from platform on date ___ )

B1. SERVICES / LEAD MODELS (capacity gate) - all must be PASS
    Open leads: ___ (limit ___)   Oldest open lead age (days): ___ (limit 7)
    Free capacity days in the next 7 business days: ___ (minimum ___)
    Completed work not yet invoiced: ___ (limit 0)   Invoices overdue more than 14 days: ___ (limit 0)
B2. PRODUCT / E-COMMERCE (inventory and conversion gate) - all must be PASS
    Item(s) to advertise:
    Units in stock: ___   Expected burst orders: ___   Usual weekly sales: ___   Cover = stock / (burst + weekly) ___ (minimum 1.5)
    Product page conversion rate, last 14 days: ___ (floor in burst brief ___)
    Fulfilment time and return rate known:   yes / no
    Margin per unit after landed cost (M16): ___ (must be positive after expected ad cost per order)

C. PLATFORM STATUS
C1. Platform new to this business?  yes / no     If yes: pixel and events verified before spend (M14-R07)  PASS / FAIL
C2. Ad policy review done on creative and landing page (M14-R13): PASS / FAIL
C3. Ad account listed in automation registry with owner and off switch: PASS / FAIL

D. DECISION
All of A, B and C pass?  yes -> write the burst brief.   no -> ads stay off; write the restart conditions (template: ads-restart-conditions.md).
```
