# Release checklist — <item> — <date UTC>

Complete in order. Do not release if any box before "Release" is unticked.

## Before release
- [ ] Change brief exists (`changes/CHG-xxxx-*/BRIEF.md`) or an `unmeasured` row with a reason is written (M04).
- [ ] Built: version identifier recorded (SHA, draft ID or content hash): ______
- [ ] Tested after build: report attached; passed ___ failed 0 skipped 0 (or every skip approved).
- [ ] Privacy guard and `verify` run: 0 errors (EV: ______).
- [ ] Reviewed independently (reviewer is not the author; lenses named; at most 2 fix rounds): EV ______
- [ ] Preview checked on desktop and phone width: no broken layout, links or forms (for no-code sites, list pages checked: ______).
- [ ] Every public claim is in `knowledge/claims.md` (M05).
- [ ] Approval record quotes the founder and names the exact version: DEC ______
- [ ] Version to release equals approved version (compared: yes).
- [ ] Rollback note written: ______
- [ ] Measurement: the baseline reading is saved before release (M04).

## Release
- [ ] Released the pinned version only. Time (UTC): ______

## After release
- [ ] Live check done (URL fetched after release; timestamp; matches approved version): EV ______
- [ ] Live HTML compared with the build (no injected differences): ______
- [ ] Forms or checkout path tested once end to end if touched: ______
- [ ] Brief status set to `live`; read-back date in the calendar: ______
- [ ] Search tool "request indexing" done where relevant (M03): ______
