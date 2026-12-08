# Doyofy showcase (V04)

The editable source of the Doyofy case study. One HTML file serves three outputs:

| Output | How | Result |
|---|---|---|
| **Reader** | open `index.html` (any static server) | A responsive case study: fluid at desktop widths, stacked on tablets, swipeable phone strips at 390 px |
| **Behance / README modules** | `index.html?export` | 16 fixed 1400 px sections, rendered at 2× (2800 px wide) |
| **Cover and social preview** | `cover.html` (and `cover.html?social`) | 1616 × 1264 Behance cover and 1280 × 640 GitHub social preview |

## Rebuild

```bash
# 1. Media: WebP derivatives and exact crops from the dated V03 capture pack (main @ 0927cb6)
python3 showcase/tools/prepare_media.py /path/to/Doyofy_Showcase_V03

# 2. Render modules, cover, social preview and viewport QA (390×844, 768×1024, 1440×900)
npm i --no-save playwright    # already a devDependency; `npm ci` is enough
CHROMIUM_EXECUTABLE_PATH=/path/to/chromium node showcase/tools/render.mjs showcase/out
```

`render.mjs` starts its own local server, waits for fonts and images, and exits non-zero if any resource 404s or a page error occurs. It reports horizontal overflow for each QA viewport. `showcase/out/` is git-ignored. The full-resolution Behance pack is published as a release asset or in the handoff ZIP, not committed.

README images in `docs/media/showcase/` are 1600 px JPEG derivatives of selected modules.

## Files

```
index.html        the case study (16 sections, each data-module="NN-name")
cover.html        cover / social canvas, sized by the viewport
styles.css        one stylesheet; html.export switches to the fixed 1400 px canvas
media/            37 full captures + 9 exact crops + 7 archive visuals (WebP), PROVENANCE.csv
brand/            Doyofy logo, gold/ivory pattern, Kareem Qabil signature (author credit only)
fonts/            Readex Pro, IBM Plex Sans Arabic, Cormorant Garamond + OFL licence texts
tools/            prepare_media.py, render.mjs, check-links.mjs
```

## Rules this source follows

- **Product pixels only in screen slots.** Every image in a device frame or loupe is a real capture or an exact rectangular crop of one. Nothing inside a screen is retouched. Crops are listed with their source rectangle and source hash in `media/PROVENANCE.csv`.
- **Version lock.** All captures come from `main` at `0927cb63de2ee6e1912a3822368006aff21bf485` (7 December 2026). If you publish a newer product version, recapture every affected screen and update the commit in the README, gallery and evidence pages. Do not mix branches in one story.
- **Honesty once, clearly.** Simulated features are named in the "Honest states" and "Under the hood" sections. Do not add metrics, badges, interviews or outcomes that did not happen.
- **Identity.** Gold, ivory, red, turquoise and charcoal belong to Doyofy. Kareem's blue and lime signature appears only as the author credit.
- **Fonts.** Only open-licence fonts are included, with their OFL texts. Commercial brand-font binaries stay out of this folder.

## Checks

```bash
node showcase/tools/check-links.mjs   # every local link and image in the README, docs and showcase resolves
```

The `Showcase checks` workflow runs this on pull requests that touch the README, `docs/` or `showcase/`.
