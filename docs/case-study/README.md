# From the envelope to the door

**Doyofy (ضيوفي) · case study · product design and AI-assisted prototyping by Kareem Qabil · 2026**

[Screens](gallery.md) · [Evidence](evidence.md) · [What changed from V03](v03-review.md) · [Designed reader source](../../showcase/README.md) · [Back to the repository](../../README.md)

![Three real phone screens read right to left: the sealed envelope, the reply form and the confirmed pass](../media/showcase/01-hero.jpg)

> **How to read this.** Every screen is a real capture of the prototype on `main` at `0927cb6` (7 December 2026), using synthetic seed data: no real guests or events. Diagrams and layout are editorial. The problem framing is a design hypothesis drawn from product logic and owner feedback; this project ran no interviews or usability study, and none is implied.

## Contents

1. [The problem](#1-the-problem)
2. [The idea: follow one family](#2-the-idea-follow-one-family)
3. [The invitation](#3-the-invitation)
4. [The studio](#4-the-studio)
5. [The guests](#5-the-guests)
6. [The tables](#6-the-tables)
7. [The door](#7-the-door)
8. [Roles](#8-roles)
9. [The system](#9-the-system)
10. [Under the hood](#10-under-the-hood)
11. [Verification](#11-verification)
12. [Reflection](#12-reflection)

## 1. The problem

**One occasion, five places to keep it.** A beautiful card does not, by itself, tell a host who replied, how many people need seats, or who has arrived. Today that knowledge is spread across a design file (what guests see), a message thread (who was invited), a spreadsheet (who replied, how many), a seating sketch (where they sit) and a door list (who has arrived).

The opportunity is **continuity**: carry the same event and party context into each next task, so nothing is re-typed and nothing drifts.

## 2. The idea: follow one family

![The Al Harbi family across four real screens](../media/showcase/04-thread.jpg)

The case study follows one party from the seed data, the Al Harbi family, through four different screens:

| Step | Screen | What it shows |
|---|---|---|
| Opened | Party drawer | The platform records that the invitation was opened on 18 November. |
| Replied | Party drawer | Four people confirmed. The reply lands on the *party*, not on a loose name. |
| Seated | Seating | Table 1 now holds 13 people for 12 seats. It is flagged, not refused. |
| Arrived | Reception | Two people are already inside and two are at the door. Reception records only who is here now. |

**Decision: the invitation party is the working unit.** Allowed, confirmed and arrived counts stay distinct on the same record ([`src/domain/parties.ts`](../../src/domain/parties.ts)). Seating and check-in read the same record, so the number "four" travels without anyone re-entering it.

## 3. The invitation

![Five real frames of the reveal](../media/showcase/05-invitation.jpg)

**Made to be opened.** The envelope invites a gesture: lift, settle, reveal. The frames above are real Chromium captures at 390 × 844. The middle three use normal motion at about 0.15 s, 0.8 s and 2.3 s after the tap, plus scheduling overhead. The first and last show the cover before the tap and the card at rest.

- **Motion has an exit.** The date and the reply stay one tap away the whole time, and reduced-motion settings present the card at rest ([gesture spec](../../review/GESTURE_SPEC.md)).
- **Less scenery, more invitation.** Owner feedback in October moved the product away from a 3D candlelit hall to flat colour fields with one motif. Three.js and its models left the build, and the card kept the stage ([V2 status](../handoff/V2_FINAL_STATUS_2026-10-28.md)).
- **One signature, every occasion.** A single identity («توقيع») dresses weddings, graduations, birthdays and openings across 13 occasion types.

<p>
<img src="../../showcase/media/archive-candlelit-3d.webp" width="58%" alt="Retired direction: the invitation inside a 3D candlelit hall">
<img src="../../showcase/media/phone-invitation-card.webp" width="22%" alt="Current direction: the card on a flat pink field">
</p>
<sub>Left: retired 3D direction, a design-book preview from the repository whose capture date is unknown. Right: current build.</sub>

## 4. The studio

![The invitation editor on desktop and phone, and the three creation stages](../media/showcase/07-studio.jpg)

**The card never leaves the stage.** On desktop, the tools sit beside the card. On a phone, the card takes the stage and the tools rise from below. Names appear on the live card as the host types.

- **Three stages, one visible result: occasion, design, details.** An unfinished draft returns to the same stage with the same design and fields ([`CreateEvent.tsx`](../../src/features/events/CreateEvent.tsx)). The archived November README said "two steps". The code says three, and this case study follows the code.
- **A saved draft is not a published invitation.** Autosave and publication are separate, so a host can experiment without silently changing what guests see ([`InvitationEditor.tsx`](../../src/features/editor/InvitationEditor.tsx)).
- **Browse freely, apply deliberately.** Scrolling the vertical template feed never replaces the saved design. An acceptance test checks this ([`tests/upgrade-workflows.mjs`](../../tests/upgrade-workflows.mjs)).

## 5. The guests

![Guest list with live filter counts and a party drawer](../media/showcase/08-guests.jpg)

**Count people. Keep families whole.** Status, allowance, reply and table context decide the next valid action, and that action sits in the row: a confirmed party without a table shows "choose a table"; a party with no phone number shows "add a number" ([`GuestsPage.tsx`](../../src/features/guests/GuestsPage.tsx)).

**Honest states, small words.**

<p>
<img src="../../showcase/media/phone-share-queue.webp" width="30%" alt="Share queue with prepared messages">
<img src="../../showcase/media/phone-replies-unmatched.webp" width="30%" alt="General-link replies waiting to be matched">
<img src="../../showcase/media/phone-guest-pass.webp" width="30%" alt="Confirmed guest pass with QR and a labelled Wallet preview">
</p>

- **Opening a message is not sending it.** The share queue prepares WhatsApp or SMS messages. Progress is recorded only after the host confirms the manual send ([`ShareQueue.tsx`](../../src/features/guests/ShareQueue.tsx)).
- **A reply still needs context.** Answers from a general link are kept apart until they are matched to a known party, so counts never double ([`RsvpPage.tsx`](../../src/features/rsvp/RsvpPage.tsx)).
- **A pass, honestly labelled.** A confirmed personal guest gets a QR code and a table. The Wallet button is a preview in this build, and it says so.

## 6. The tables

![Seating with capacity rings and an over-capacity warning](../media/showcase/10-seating.jpg)

**Warn, don't block.** Capacity stays visible on every table. An over-full table is still seated and surfaced with two ways out: move a party, or raise the capacity. The host decides ([`src/domain/seating.ts`](../../src/domain/seating.ts)).

This is a party-to-table planner, not a measured floor plan, and the product says so on the map itself: «ترتيب للعرض فقط، وليس مخطط القاعة الفعلي».

## 7. The door

![Reception: find, match and record a partial arrival](../media/showcase/11-arrival.jpg)

**A family may arrive in parts.** Reception finds a party by scan, name, phone or code. Declines and partial arrivals are visible before anyone taps, and the counter asks only "how many are entering now?" Corrections are part of the task, and every check-in can be undone ([`src/domain/checkin.ts`](../../src/domain/checkin.ts), [`GateMode.tsx`](../../src/features/check-in/GateMode.tsx)). Camera scanning is simulated in this prototype.

## 8. Roles

| Role | Can | Cannot |
|---|---|---|
| Host (organizer) | Everything | — |
| Coordinator | Add, edit, share, remind, seat, check in | Delete or transfer guests, export files, pay, create or archive events, publish |
| Caterer | Food report and menu settings; read-only guests and tables | Everything else |
| Reception | A focused door mode for the check-in permission | — |

The table is enforced in the domain and mock service layer, not only hidden in the UI ([`src/domain/roles.ts`](../../src/domain/roles.ts)). A production API must enforce the same rules.

## 9. The system

![Brand tokens, type specimen and the organizer in light and dark](../media/showcase/13-system.jpg)

**Character in the card, calm in the tools.** Celebration at the entrance, editorial clarity in the workspace, and a quieter evening tone at the door.

| Token | Value |
|---|---|
| Gold / Ivory / Beige | `#C7A661` · `#F2EAD9` · `#E4D5B4` |
| Red / Turquoise / Charcoal | `#BC4749` · `#2EB7B7` · `#262626` |
| Display / interface type | Readex Pro · IBM Plex Sans Arabic |
| Radii · touch target · base step | 8 / 12 px · 44 px · 4 px |

These values are read from the shipped tokens ([`fonts.css`](../../src/ui/styles/fonts.css), [`density.css`](../../src/ui/styles/density.css)), not from older proposals. The organizer's dark appearance never repaints the invitation's own palette.

## 10. Under the hood

**Separate the rules from the screens.**

```
Interfaces        Organizer · Studio · Guest · Reception
Domain rules      parties · counts · seating · check-in · roles & permissions
Service contracts typed, one API, swappable implementations
  ├─ Local runtime    browser storage (localStorage; audio bytes in IndexedDB) · ACTIVE
  └─ Remote adapters  written · NOT SELECTED
Invitation engine cards · motion · reveal · audio, behind its own boundary
```

Stack: React 19, TypeScript, esbuild, GSAP, Lottie (light build), Playwright and jsdom ([`package.json`](../../package.json), [`src/services/index.ts`](../../src/services/index.ts)).

| Working in this build | Simulated, and labelled in the product |
|---|---|
| Three-stage creation with draft recovery | Replies from shared links do not reach the host |
| Party-level guest list, filters and CSV export | WhatsApp / SMS open a prepared message |
| Seating with capacity warnings | Checkout, camera scanning, Wallet issuance |
| Reception with partial arrival and undo | Uploaded audio stays on the device |
| Roles and permissions, light and dark, RTL | No server-side storage or delivery provider |

## 11. Verification

Recorded on **7 December 2026** on `main` at `0927cb6`, in a local Linux and Chromium environment. `npm ci`, `npm run validate` and `npm test` exited 0:

| Check | Result |
|---|---|
| Unit tests | 173 / 173 |
| Core DOM · route mounts · roles DOM | 49 / 49 · 34 / 34 · 10 / 10 |
| Browser release gate | 231 / 231 screens |
| Phone journey | 29 / 29 |
| Upgrade acceptance | 6 scenarios |
| Token contrast | 70 / 70 |
| Shipped asset references | 77 / 77 |

React `act()` warnings remain in the DOM logs. A first attempt failed because a preinstalled Chromium launcher pointed to a missing binary; the suite then passed with an installed Chromium. **Not established here:** interviews or usability participants, conversion or retention, physical iOS or Android testing, live payment, messaging or Wallet, or accessibility conformance. See [evidence](evidence.md).

## 12. Reflection

1. **Visual richness needs a job.** Celebration belongs where the occasion begins. Data and corrections need room to work.
2. **Convenience needs honest states.** A prepared message, a local reply and a preview pass must never look like a finished transaction.
3. **Test the whole occasion.** Next, observe hosts and reception staff on real tasks before claiming outcomes.
4. **Make the shared state real.** Server authorization, durable data, cross-device replies, shared audio and delivery providers are the next build.

---

<sub>Design the card. Respect everything after it. · Doyofy Studio · Kareem Qabil</sub>
