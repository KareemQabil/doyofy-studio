# Documentation index

This repository has many documents written across several rounds. This page separates **what describes the product today** from **technical references** and **dated history**. When an older document disagrees with the code on `main`, the code wins. For example, several older files describe a two-step or five-step creation flow or a 3D hall; `main` has three creation stages and flat scenes.

## Start here (current)

| Document | What it is |
|---|---|
| [README](../README.md) · [العربية](../README.ar.md) | What Doyofy is, its status, how to run and verify it, and its limits |
| [Case study](case-study/README.md) | Problem, decisions, real screens, engineering, verification, reflection |
| [Screen gallery](case-study/gallery.md) | Every published capture, with state, viewport, theme, route and commit |
| [Evidence](case-study/evidence.md) · [registry CSV](case-study/evidence-registry.csv) | Where each claim comes from |
| [V03 → V04 review](case-study/v03-review.md) | What was wrong with the previous showcase and what changed |
| [Showcase source](../showcase/README.md) | Rebuild the reader, Behance modules, cover and README images |
| [Contributing](../CONTRIBUTING.md) | Setup, checks, and refreshing captures honestly |

## Product and technical reference

| Document | Notes |
|---|---|
| [Routes and flows](ROUTES_AND_FLOWS.md) | Route map of the app |
| [UX language](UX_LANGUAGE.md) | Copy and voice rules (modern Arabic, Egyptian, Saudi) |
| [Asset provenance](ASSET_PROVENANCE.md) | Packs, licences, hashes; read with `asset-index.json` and `license-index.json` |
| [Workflow audit and plan — 21 Nov 2026](audit/README.md) | Requirement coverage and verification of the last product upgrade |
| [Final polish plan](audit/FINAL_POLISH_PLAN.md) | Owner decisions, including roles |
| [Planning set](plan/README.md) | Product, data/services, delivery, decisions and acceptance |
| [Architecture](ARCHITECTURE.md) | ⚠️ Describes the invitation **engine** as of October. Its wizard and Three.js sections are historical; see the case study's [Under the hood](case-study/README.md#10-under-the-hood) for the current app layers |
| [`backend/`](../backend) | Inactive production backend work; not selected by the running prototype |

## Dated history (kept for traceability, not current)

| Location | Notes |
|---|---|
| [`handoff/`](handoff) | October handoffs, including the V2 status and the [Vercel deploy guide](handoff/V2_FINAL_STATUS_2026-10-28.md#deploy-to-vercel) |
| [`archive/`](archive) | Superseded round documents, the [22 Nov README](archive/README_2026-11-22.md) and the [legacy README](archive/LEGACY_README.md) |
| Root `START_HERE.md`, `HANDOFF_FOR_NEXT_AGENT.md`, `CLAUDE_HANDOFF_PROMPT.md`, `DOYOFY_UX_PROTOTYPE_MASTER_SPEC.md`, `GITHUB_EXPORT_NOTES.md`, `ASSET_COMPLETENESS.md` | Agent handoffs and export notes from earlier rounds. Their counts and claims belong to those rounds |
| Root `*_MANIFEST.json`, `SOURCE_SNAPSHOT.json`, `asset-index.json`, `verify_delivery.py` | Machine-readable delivery and integrity records from earlier exports |
| [`review/`](../review), [`review-screens/`](../review-screens), [`studio-design-book/`](../studio-design-book), [`experiments/`](../experiments) | Earlier review reports, screens, design-book previews and experiments |
