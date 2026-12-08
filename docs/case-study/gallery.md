# Screen gallery

Real captures of the Doyofy prototype. All of them come from `main` at [`0927cb6`](https://github.com/KareemQabil/doyofy-studio/commit/0927cb63de2ee6e1912a3822368006aff21bf485), were taken in Chromium on 7 December 2026 at device pixel ratio 2 with a fixed clock (2026-12-07 12:00 UTC), and use synthetic seed data. The images here are WebP re-encodings at the original resolution; nothing inside a screen was retouched. Hashes of the original PNGs are in [`showcase/media/PROVENANCE.csv`](../../showcase/media/PROVENANCE.csv).

[Case study](README.md) · [Repository](../../README.md)

## Guest side

<p><img src="../../showcase/media/phone-guest-cover.webp" width="23%" alt="General-link cover, reduced motion"> <img src="../../showcase/media/phone-reveal-1.webp" width="23%" alt="Normal-motion reveal, sequential elapsed 150ms after click + scheduling overhead"> <img src="../../showcase/media/phone-reveal-2.webp" width="23%" alt="Normal-motion reveal, sequential elapsed 800ms after click + scheduling overhead"> <img src="../../showcase/media/phone-reveal-3.webp" width="23%" alt="Normal-motion reveal, sequential elapsed 2300ms after click + scheduling overhead"> <img src="../../showcase/media/phone-invitation-card.webp" width="23%" alt="Real invitation player, reduced motion"> <img src="../../showcase/media/phone-guest-rsvp.webp" width="23%" alt="Direct reply before submission"> <img src="../../showcase/media/phone-guest-pass.webp" width="23%" alt="Confirmed fictional party, QR preview"></p>

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `phone-guest-cover` | General-link cover, reduced motion | 390x844 | light | `/i/noura-faisal` |
| `phone-reveal-1` | Normal-motion reveal, sequential elapsed 150ms after click + scheduling overhead | 390x844 | light | `/i/noura-faisal` |
| `phone-reveal-2` | Normal-motion reveal, sequential elapsed 800ms after click + scheduling overhead | 390x844 | light | `/i/noura-faisal` |
| `phone-reveal-3` | Normal-motion reveal, sequential elapsed 2300ms after click + scheduling overhead | 390x844 | light | `/i/noura-faisal` |
| `phone-invitation-card` | Real invitation player, reduced motion | 390x844 | light | `/i/noura-faisal?play=1` |
| `phone-guest-rsvp` | Direct reply before submission | 390x844 | light | `/i/noura-faisal` |
| `phone-guest-pass` | Confirmed fictional party, QR preview | 390x844 | light | `/i/noura-faisal/BQKZ9` |

## Creation and studio

<p><img src="../../showcase/media/phone-occasion.webp" width="23%" alt="Occasion chooser"> <img src="../../showcase/media/phone-create-design.webp" width="23%" alt="Wizard stage 2; explicit template selection"> <img src="../../showcase/media/phone-create-details.webp" width="23%" alt="Wizard stage 3; synthetic Noura and Faisal; date entered"> <img src="../../showcase/media/phone-templates.webp" width="23%" alt="Template feed, browsing does not apply"> <img src="../../showcase/media/phone-editor-tools.webp" width="23%" alt="Real mobile content tools expanded"></p>

<img src="../../showcase/media/desk-editor.webp" alt="Published invitation, content section at 1440x900">

<img src="../../showcase/media/tablet-editor.webp" alt="Published invitation, content section at 768x1024">

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `phone-occasion` | Occasion chooser | 390x844 | light | `/app/events/new` |
| `phone-create-design` | Wizard stage 2; explicit template selection | 390x844 | light | `/app/events/new?type=wedding` |
| `phone-create-details` | Wizard stage 3; synthetic Noura and Faisal; date entered | 390x844 | light | `/app/events/new?type=wedding` |
| `phone-templates` | Template feed, browsing does not apply | 390x844 | light | `/app/events/evt_wedding/invitation/templates` |
| `phone-editor-tools` | Real mobile content tools expanded | 390x844 | light | `/app/events/evt_wedding/invitation/design` |
| `desk-editor` | Published invitation, content section | 1440x900 | light | `/app/events/evt_wedding/invitation/design` |
| `tablet-editor` | Published invitation, content section | 768x1024 | light | `/app/events/evt_wedding/invitation/design` |

## Organizer: guests and replies

<p><img src="../../showcase/media/phone-guests.webp" width="23%" alt="Seeded parties, list"> <img src="../../showcase/media/phone-party.webp" width="23%" alt="Party drawer with state-aware actions"> <img src="../../showcase/media/phone-share-queue.webp" width="23%" alt="Prepared share sheet, no messages sent"> <img src="../../showcase/media/phone-replies-unmatched.webp" width="23%" alt="General-link replies requiring matching"></p>

<img src="../../showcase/media/desk-guests.webp" alt="Seeded parties, list at 1440x900">

<img src="../../showcase/media/desk-share-queue.webp" alt="Prepared share sheet, no messages sent at 1440x900">

<img src="../../showcase/media/desk-replies-unmatched.webp" alt="General-link replies requiring matching at 1440x900">

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `desk-guests` | Seeded parties, list | 1440x900 | light | `/app/events/evt_wedding/guests` |
| `phone-guests` | Seeded parties, list | 390x844 | light | `/app/events/evt_wedding/guests` |
| `phone-party` | Party drawer with state-aware actions | 390x844 | light | `/app/events/evt_wedding/guests?party=pty_w02` |
| `phone-share-queue` | Prepared share sheet, no messages sent | 390x844 | light | `/app/events/evt_wedding/guests` |
| `desk-share-queue` | Prepared share sheet, no messages sent | 1440x900 | light | `/app/events/evt_wedding/guests` |
| `phone-replies-unmatched` | General-link replies requiring matching | 390x844 | light | `/app/events/evt_wedding/rsvp?tab=unmatched` |
| `desk-replies-unmatched` | General-link replies requiring matching | 1440x900 | light | `/app/events/evt_wedding/rsvp?tab=unmatched` |

## Seating

<p><img src="../../showcase/media/phone-seating.webp" width="23%" alt="Confirmed parties and actual tables"></p>

<img src="../../showcase/media/desk-seating.webp" alt="Confirmed parties and actual tables at 1440x900">

<img src="../../showcase/media/tablet-seating.webp" alt="Confirmed parties and actual tables at 768x1024">

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `desk-seating` | Confirmed parties and actual tables | 1440x900 | light | `/app/events/evt_wedding/seating` |
| `tablet-seating` | Confirmed parties and actual tables | 768x1024 | light | `/app/events/evt_wedding/seating` |
| `phone-seating` | Confirmed parties and actual tables | 390x844 | light | `/app/events/evt_wedding/seating` |

## Event day: reception and catering

<p><img src="../../showcase/media/phone-gate.webp" width="23%" alt="Arrival mode"> <img src="../../showcase/media/phone-gate-search.webp" width="23%" alt="Partial-arrival family lookup"> <img src="../../showcase/media/phone-gate-party.webp" width="23%" alt="Al Harbi family: four confirmed, two arrived, remaining count before recording"> <img src="../../showcase/media/phone-catering.webp" width="23%" alt="Food-only role"></p>

<img src="../../showcase/media/desk-gate-search.webp" alt="Partial-arrival family lookup at 1440x900">

<img src="../../showcase/media/desk-catering.webp" alt="Food-only role at 1440x900">

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `phone-gate` | Arrival mode | 390x844 | light | `/check-in/evt_wedding` |
| `phone-gate-search` | Partial-arrival family lookup | 390x844 | light | `/check-in/evt_wedding` |
| `phone-gate-party` | Al Harbi family: four confirmed, two arrived, remaining count before recording | 390x844 | light | `/check-in/evt_wedding` |
| `desk-gate-search` | Partial-arrival family lookup | 1440x900 | light | `/check-in/evt_wedding` |
| `phone-catering` | Food-only role | 390x844 | light | `/app/events/evt_wedding/guests` |
| `desk-catering` | Food-only role | 1440x900 | light | `/app/events/evt_wedding/guests` |

## Overview, appearance and viewports

<p><img src="../../showcase/media/phone-overview.webp" width="23%" alt="Before-event overview"> <img src="../../showcase/media/phone-overview-dark.webp" width="23%" alt="Organizer dark appearance"> <img src="../../showcase/media/phone-home.webp" width="23%" alt="Seeded wedding in nine days"></p>

<img src="../../showcase/media/desk-home.webp" alt="Seeded wedding in nine days at 1440x900">

<img src="../../showcase/media/desk-overview.webp" alt="Before-event overview at 1440x900">

<img src="../../showcase/media/desk-overview-dark.webp" alt="Organizer dark appearance at 1440x900">

<img src="../../showcase/media/tablet-overview.webp" alt="Before-event overview at 768x1024">

| Capture | State | Viewport | Theme | Route |
|---|---|---|---|---|
| `desk-home` | Seeded wedding in nine days | 1440x900 | light | `/app/events` |
| `desk-overview` | Before-event overview | 1440x900 | light | `/app/events/evt_wedding/overview` |
| `desk-overview-dark` | Organizer dark appearance | 1440x900 | dark | `/app/events/evt_wedding/overview?appearance=dark` |
| `tablet-overview` | Before-event overview | 768x1024 | light | `/app/events/evt_wedding/overview` |
| `phone-overview` | Before-event overview | 390x844 | light | `/app/events/evt_wedding/overview` |
| `phone-overview-dark` | Organizer dark appearance | 390x844 | dark | `/app/events/evt_wedding/overview?appearance=dark` |
| `phone-home` | Seeded wedding in nine days | 390x844 | light | `/app/events` |

## Not shown as product screens

Low- and mid-fidelity studies, journey maps and diagrams from the V03 pack were reconstructed *after* implementation to explain the structure. They are kept with that label in the V03 handoff and are not presented here as original process artefacts.
