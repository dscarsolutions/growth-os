# Rollback note — <item>

Write before release. A rollback that has not been written down will not be done quickly.

- **Release version:** <SHA | draft ID | content hash>
- **Previous good version:** <SHA | draft ID | content hash>
- **Who can roll back:** <founder | AI under DEC-xxxx>
- **Trigger (roll back if any is true):** <for example: live check mismatch; form not delivering; checkout error rate above X; page not rendering; complaint about a claim>
- **Steps (numbered, exact):**
  1. <for example: restore previous theme version in the platform's version list>
  2. <for example: revert commit and redeploy the previous SHA>
  3. <for example: unpublish the post or listing>
- **After rollback:** run the live check on the previous version; record an incident (`core/templates/incident.md`); set the change brief status to `closed` with result `fail` or `inconclusive` and a reason.
- **Data or customer effects of rolling back:** <none | list>
- **Time to roll back (estimate):** <minutes>
