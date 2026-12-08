# V03 → V04: what was wrong, and what changed

V03 (7 December 2026) was a complete, honest, 32-board publication: 32 fixed 1600 × 1100 boards, a PDF, 8 Behance slices and 66 fresh captures. Its truthfulness held up. The problems were in storytelling, legibility and how it travelled to GitHub and Behance.

## The problems

| # | Problem in V03 | Why it mattered |
|---|---|---|
| 1 | **The same template 32 times.** Eyebrow, serif headline at top left, paragraph at top right, then a laptop and phone pair. About 14 boards reuse the laptop-plus-phone composition. | No rhythm or climax. Viewers stop scrolling by board 8. |
| 2 | **Product too small to read.** Desktop captures sit inside small CSS laptops; at Behance's 1400 px display width, Arabic UI text inside them is around 5–6 px. | The craft (counts, warnings, partial arrival) is invisible, so the case study argues for details nobody can see. |
| 3 | **An Arabic-first product in an English-only voice.** Every headline is English Cormorant. Arabic appears only inside screenshots. | The product's main point, Arabic RTL, is missing from the presentation's own typography. |
| 4 | **Provenance noise on every board.** A footer such as "SOURCE E05 · E21 · C13 · PROVENANCE IN APPENDIX" plus repeated disclaimers. | Honesty is essential, but saying it 32 times reads as legal text. Saying it once, clearly, is stronger. |
| 5 | **Pale process boards.** Boards 03, 05–09 and 11 are beige diagrams with small grey text and wireframe boxes. | Low contrast, low information. They look empty next to the real product. |
| 6 | **No through-line.** Each board stands alone. The connected lifecycle, the product's point, is asserted rather than shown. | The real seed data already contains a perfect thread, the Al Harbi family, and V03 never followed it. |
| 7 | **Weak cover.** A cropped laptop, a cheaply tilted phone and an off-centre badge, with no hint of the lifecycle. | The cover is the Behance thumbnail and the README hero. It has to sell the idea in one look. |
| 8 | **Behance format.** Four boards stitched into 1600 × 4400 strips, with no 808 × 632 cover. | Behance downsamples to 1400 px, stitched strips repeat footers, and the project has no proper thumbnail. |
| 9 | **A test-count board inside a design story.** Board 30 lists unit test counts as a design page, beside a "not established" list. | It belongs in an engineering note, not the emotional arc. |
| 10 | **Mobile reader scaled the boards.** Phones show shrunken posters with short captions. | It is not a reading experience. |
| 11 | **Repository front door.** The README was an internal changelog with no image, claimed "two steps" (the code has three), had no About description or topics, and pointed to dated handoff files first. | A GitHub visitor could not tell what the product is. |
| 12 | **Stale architecture doc.** `docs/ARCHITECTURE.md` still describes a five-step wizard and the Three.js candlelit hall as current. | It contradicts the shipped product. |

## What V04 does instead

- **One narrative device: follow one family.** The Al Harbi party is traced from opened, to replied (4), to seated (Table 1 at 13/12), to arrived (2 + 2), using exact crops of real screens. This is the lifecycle shown, not described.
- **Bilingual headline system.** An Arabic display line (Readex Pro) over an English italic line (Cormorant) in every chapter, with the hero reading right to left like the product.
- **Chapter colour rhythm.** Night (invitation), paper (studio), ivory (guests), night (tables), **gold** (door), paper (roles), ivory (system), giving the long scroll a pulse and a climax.
- **Readable product.** Large phones, big browser crops, loupes on real details (filter counts, the row action, the over-capacity ring, the warning banner) and short phone crops where screens are empty below.
- **Honesty stated once.** One method note, an "Honest states" chapter that turns simulation labels into a design value, and an engineering chapter with a real/simulated table and the dated verification line.
- **One source, three outputs.** `showcase/index.html` is a true responsive reader (phone rows become swipeable strips). `?export` renders 16 fixed 1400 px modules at 2× for Behance, and `cover.html` renders the 1616 × 1264 Behance cover and a 1280 × 640 GitHub social preview.
- **GitHub-native front door.** A new README with hero, status, navigation, curated screens, run and verify commands, and an honest limits table; an Arabic README; a Markdown case study; a generated gallery with viewport, state, commit and route for each screen; an evidence map; a docs index; and a link check in CI.

## Kept from V03

Its evidence discipline (registry, capture manifest, hashes), the capture set itself, the open fonts and their licences, and the rule that author blue and lime is a signature, never the product's brand.
