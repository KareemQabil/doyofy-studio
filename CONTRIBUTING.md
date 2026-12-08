# Contributing

Thanks for looking after Doyofy. The project is a browser-local prototype, so most changes are UI, domain rules, tests or documentation.

## Setup

```bash
npm ci
npm start            # build and serve locally
npm run dev          # rebuild on change
```

Browser tests need Chromium: `npx playwright install chromium`, or set `CHROMIUM_EXECUTABLE_PATH`.

## Before you open a pull request

```bash
npm run validate     # typecheck · unit · DOM · build · token contrast · shipped assets
npm test             # adds the browser release gate, phone journey and upgrade acceptance
```

The [Prototype checks](.github/workflows/prototype-checks.yml) workflow runs these on every pull request. Pull requests that touch the README, `docs/` or `showcase/` also run [Showcase checks](.github/workflows/showcase-checks.yml) (`node showcase/tools/check-links.mjs`).

Some tests write tracked result files (for example the journey results). Keep fresh logs when you need them as evidence, and restore only the test-generated change before committing.

## Rules worth keeping

- **Permissions live in the domain and services.** If a role cannot do something, `src/domain/roles.ts` and the mock repositories must refuse it, not just the UI.
- **Honest states.** Never present a prepared message, a local reply, a simulated checkout or a Wallet preview as a completed external action.
- **Never commit secrets.** `.env.example` lists variable names only.
- **Assets.** Record the source and licence of any new asset in `asset-index.json` / `license-index.json` and `docs/ASSET_PROVENANCE.md`. Do not commit commercial font binaries.

## Updating the showcase and screenshots

The case study, gallery and README images are pinned to a single product commit. If the product changes and you want the presentation to show it:

1. Recapture every affected screen from **one** commit, using the same seed fixture and fixed clock (the V03 capture scripts document the procedure).
2. Run `python3 showcase/tools/prepare_media.py <capture-pack>` and `node showcase/tools/render.mjs showcase/out`.
3. Update the commit and date in `README.md`, `README.ar.md`, `docs/case-study/*` and `showcase/index.html`.
4. Keep older captures labelled with their own date and commit; do not relabel them as new.

See [`showcase/README.md`](showcase/README.md) for the full pipeline.
