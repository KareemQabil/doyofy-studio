<div align="center">

<img src="showcase/brand/doyofy-logo.svg" alt="Doyofy" width="170">

# ضيوفي · Doyofy Studio

**From the envelope to the door.** An Arabic-first invitation and guest-management prototype that keeps one occasion connected: the card, the replies, the tables and the arrival.

[Case study](docs/case-study/README.md) · [Screens](docs/case-study/gallery.md) · [Run it](#run-it-locally) · [Architecture](#how-it-is-built) · [Verification](#verification) · [Limits](#what-is-real-and-what-is-simulated) · [العربية](README.ar.md)

</div>

<img src="docs/media/showcase/01-hero.jpg" alt="Three real phone screens of Doyofy read right to left: the sealed invitation envelope, the guest reply form and the confirmed guest pass with a QR code and table">

> **Status:** a working, browser-local prototype. Accounts and event data stay in your browser, and nothing is sent to real guests. The screens on this page were captured on `main` at [`0927cb6`](https://github.com/KareemQabil/doyofy-studio/commit/0927cb63de2ee6e1912a3822368006aff21bf485) on 7 December 2026, using synthetic data.

## What it does

A wedding card is the first thing guests see, and the smallest part of the night a host has to manage. Doyofy connects the expressive invitation with the quieter work that follows it.

| | |
|---|---|
| **Invitation studio** | 13 occasion types, animated invitation faces, a three-stage creation flow (occasion → design → details) with draft recovery, and a card-first editor where saving a draft never changes what guests see. |
| **Guest view** | The envelope reveal, a direct route to date and reply, a bounded party reply, and a pass with QR and table for confirmed personal guests. |
| **Organizer workspace** | Parties instead of loose names: allowed, confirmed and arrived counts, status filters, a share queue, reply matching, CSV export and roles. |
| **Seating** | Party-to-table assignment with visible capacity. Over-full tables are warned about, not blocked. |
| **Reception** | A focused door mode: find a party, record a partial arrival, correct a mistake. |

## One family, four screens

<img src="docs/media/showcase/04-thread.jpg" alt="The Al Harbi family across four real screens: the invitation opened on 18 November, four people confirmed for Table 1, Table 1 flagged at 13 of 12 seats, and two people arriving while two are already inside">

The same party record carries its count from the reply to the table to the door. That continuity is the product. Read the [full case study](docs/case-study/README.md) for the decisions behind each step.

<table>
<tr>
<td width="50%"><img src="docs/media/showcase/05-invitation.jpg" alt="Five real frames of the envelope reveal"><br><sub><b>The invitation.</b> Lift, settle, reveal, with the date and reply one tap away and a reduced-motion path.</sub></td>
<td width="50%"><img src="docs/media/showcase/10-seating.jpg" alt="Seating view with capacity rings and an over-capacity warning"><br><sub><b>The tables.</b> Capacity stays visible. A full table gets two ways out: move a party or raise the capacity.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/media/showcase/08-guests.jpg" alt="Guest list with live filter counts and a party drawer"><br><sub><b>The guests.</b> Every filter carries its live count, and the next valid action sits in the row.</sub></td>
<td width="50%"><img src="docs/media/showcase/11-arrival.jpg" alt="Reception screens: find, match and record a partial arrival"><br><sub><b>The door.</b> A family may arrive in parts, and reception records only who is there.</sub></td>
</tr>
</table>

More real screens, with viewport, state and commit for each, are in the [screen gallery](docs/case-study/gallery.md).

## Run it locally

Requires Node.js and npm; CI uses Node 24.

```bash
npm ci
npm start          # build and serve the prototype locally
```

## Verification

```bash
npm run test:quick   # typecheck · unit · DOM suites
npm run validate     # test:quick + build + token contrast + shipped-asset checks
npm test             # test:quick + browser release gate + phone journey + upgrade acceptance
npm run test:upgrade # focused mobile, template, audio, table-order and checkout journeys
```

Browser checks use `CHROMIUM_EXECUTABLE_PATH`, a supported system Chromium, or Playwright's browser (`npx playwright install chromium`). The [Prototype checks](.github/workflows/prototype-checks.yml) workflow runs `validate`, the upgrade journeys, the release gate and the phone journey on every pull request.

**Last recorded full run:** 7 December 2026 on `0927cb6`: 173/173 unit, 49/49 core DOM, 34/34 route mounts, 10/10 roles DOM, 231/231 release-gate screens, 29/29 phone journey, 6 upgrade scenarios, 70/70 contrast pairs and 77/77 shipped asset references. These are automated checks, not a usability study. Details and logs: [case-study evidence](docs/case-study/evidence.md).

## How it is built

React 19 and TypeScript, bundled with esbuild into a static `dist/`. GSAP and a light Lottie player run the motion, and Playwright plus jsdom run the tests.

```
src/features   organizer, editor, guest and reception screens
src/domain     parties, counts, seating, check-in, roles and permissions
src/services   typed service contracts → mock (browser) runtime · remote adapters (written, not selected)
src/studio, src/engine, src/cards, src/scenes   the invitation engine, behind its own boundary
public/assets  shipped artwork, fonts, audio and scene resources
backend/       inactive production backend work and setup notes
showcase/      the editable case-study reader, cover and render pipeline
```

Permissions are enforced in the domain and mock service layer, not only hidden in the UI ([`src/domain/roles.ts`](src/domain/roles.ts)).

## What is real and what is simulated

| Working in this build | Simulated and labelled in the product |
|---|---|
| Three-stage creation with draft recovery | Replies from shared links are a demo and do not reach the organizer |
| Party-level guest list, filters, CSV export | WhatsApp and SMS open a prepared message for manual sending |
| Seating with capacity warnings | Checkout, camera scanning and Wallet issuance |
| Reception with partial arrival and undo | Uploaded audio stays in this browser |
| Roles and permissions, light and dark, RTL | No automated delivery or server-side storage yet |

## Deployment

`npm run build` emits a static `dist/`. [`vercel.json`](vercel.json) provides SPA routing, `noindex`, a Content-Security-Policy without inline scripts, immutable caching for hashed entries and a week for `assets/`. Set `SITE_URL` (or rely on `VERCEL_PROJECT_PRODUCTION_URL`) so share previews use absolute URLs. Step by step: [deploy guide](docs/handoff/V2_FINAL_STATUS_2026-10-28.md#deploy-to-vercel).

A hosted build is listed as the repository homepage ([doyofy-studio-laf2.vercel.app](https://doyofy-studio-laf2.vercel.app)). Its deployed commit is not verified here, so it may differ from the screens above.

## Documentation

- [Case study](docs/case-study/README.md): problem, decisions, real screens, engineering, verification and reflection.
- [Documentation index](docs/README.md): current docs, technical references and dated archives, kept apart.
- [Showcase source](showcase/README.md): rebuild the case-study reader, Behance modules and README images.
- [Contributing](CONTRIBUTING.md): setup, checks, and how to refresh captures honestly.

## Credits and rights

Product design and AI-assisted prototyping by **Kareem Qabil**.

Artwork, audio and fonts have mixed provenance and are documented in [`docs/ASSET_PROVENANCE.md`](docs/ASSET_PROVENANCE.md), `asset-index.json` and `license-index.json`. Keeping an asset in this repository does not grant extra redistribution rights. [`public/assets/fonts/brand/README.txt`](public/assets/fonts/brand/README.txt) documents font restrictions. The showcase uses Readex Pro, IBM Plex Sans Arabic and Cormorant Garamond under the SIL Open Font License; the licence texts are in [`showcase/fonts/`](showcase/fonts). No blanket licence covers this repository.

Do not commit credentials or local `.env` values; `.env.example` lists names only. The previous README is preserved in [`docs/archive/README_2026-11-22.md`](docs/archive/README_2026-11-22.md), and the original one in [`docs/archive/LEGACY_README.md`](docs/archive/LEGACY_README.md).
