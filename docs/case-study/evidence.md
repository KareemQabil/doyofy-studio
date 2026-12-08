# Evidence behind the case study

Every factual claim in the [case study](README.md), the [README](../../README.md) and the [showcase reader](../../showcase/index.html) traces back to a source file at a pinned commit, a dated log, or a real capture. The full registry from the V03 inspection (58 entries, with line ranges and permalinks) is in [`evidence-registry.csv`](evidence-registry.csv).

**Pinned product version:** `main` at `0927cb63de2ee6e1912a3822368006aff21bf485`. It was re-checked as the head of `main` on 8 December 2026 when this showcase was built.

## Claims used in V04

| Claim | Source | Registry |
|---|---|---|
| Browser-local prototype; shared-link replies do not reach the organizer; manual WhatsApp/SMS; no live payment, delivery, Wallet issuance or camera | [`docs/archive/README_2026-11-22.md`](../archive/README_2026-11-22.md) (former README, lines 18–24 at the pin) | E01 |
| Creation has three stages (occasion, design, details) and restores drafts | [`src/features/events/CreateEvent.tsx`](../../src/features/events/CreateEvent.tsx) | E02 |
| Stack: React 19, TypeScript, esbuild, GSAP, Lottie, Playwright, jsdom | [`package.json`](../../package.json) | E03 |
| Problem framing comes from owner-driven requirements, not interviews | [`docs/plan/PRODUCT_AND_UX.md`](../plan/PRODUCT_AND_UX.md) | E04, R01 |
| Party-level counts (allowed, confirmed, arrived) | [`src/domain/parties.ts`](../../src/domain/parties.ts) | E05 |
| Owner, coordinator and caterer permissions, also enforced by the services | [`src/domain/roles.ts`](../../src/domain/roles.ts) | E06 |
| Sharing is manual and confirms progress | [`src/features/guests/ShareQueue.tsx`](../../src/features/guests/ShareQueue.tsx) | E08 |
| Card-first editor, autosave separate from publication | [`src/features/editor/InvitationEditor.tsx`](../../src/features/editor/InvitationEditor.tsx) | E11 |
| Seating assignment, capacity and alternatives | [`src/features/seating/SeatingPage.tsx`](../../src/features/seating/SeatingPage.tsx), [`src/domain/seating.ts`](../../src/domain/seating.ts) | E12, E24 |
| 3D candlelit hall and Three.js removed after owner feedback | [`docs/handoff/V2_FINAL_STATUS_2026-10-28.md`](../handoff/V2_FINAL_STATUS_2026-10-28.md) | E13, A01 |
| Font roles and token values | [`src/ui/styles/fonts.css`](../../src/ui/styles/fonts.css), [`src/ui/styles/density.css`](../../src/ui/styles/density.css) | E16, E17 |
| Gesture alternatives and reduced motion | [`review/GESTURE_SPEC.md`](../../review/GESTURE_SPEC.md) | E18 |
| Browsing the template feed does not apply a template | [`tests/upgrade-workflows.mjs`](../../tests/upgrade-workflows.mjs) | E19 |
| Uploaded audio is local (metadata plus IndexedDB bytes) | [`src/domain/audio-library.ts`](../../src/domain/audio-library.ts) | E20 |
| Guest row actions derive from state | [`src/features/guests/GuestsPage.tsx`](../../src/features/guests/GuestsPage.tsx) | E21 |
| Unmatched general-link replies are held for matching | [`src/features/rsvp/RsvpPage.tsx`](../../src/features/rsvp/RsvpPage.tsx) | E23 |
| Partial check-in; every check-in can be undone | [`src/domain/checkin.ts`](../../src/domain/checkin.ts), [`src/features/check-in/GateMode.tsx`](../../src/features/check-in/GateMode.tsx) | E25 |
| Organizer appearance does not repaint the invitation | [`src/app/review.tsx`](../../src/app/review.tsx) | E27 |
| Mock service container active, remote adapters not selected | [`src/services/index.ts`](../../src/services/index.ts) | E28 |
| Test results of 7 December 2026 | V03 handoff `production/logs/validate.log`, `npm-test-final.log` | E29, Q01 |

## Media

- **Product screens:** 66 PNG captures from the V03 pack, made with a fixed clock and seed fixture. V04 publishes 37 of them as WebP at the original resolution, plus 9 exact rectangular crops. Each file, its source PNG hash and its crop rectangle are listed in [`showcase/media/PROVENANCE.csv`](../../showcase/media/PROVENANCE.csv).
- **Archive visuals:** the candlelit 3D preview and the signature ribbon faces come from `studio-design-book/previews/` at the pinned commit. Their original capture dates are unknown, and they are labelled as such wherever they appear.
- **Synthetic data:** all names, phone numbers and events (Noura and Faisal's wedding, the Al Harbi family) are seed fixtures.

## Not claimed

No interviews, usability participants, conversion or retention data, physical-device testing, accessibility conformance, live payment, messaging or Wallet integration. Automated test counts are not product outcomes.
