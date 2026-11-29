# Webseidon

Build fast, quiet websites across desktop AI clients using a reusable plugin, Playwright gates, guard hooks, and Quality/Process dashboards. Published as **Webseidon** (formerly Website Crafter) by [SoulCraft-Org](https://github.com/SoulCraft-Org) under [Apache-2.0](LICENSE).

Spec: [docs/SPEC.md](docs/SPEC.md). Live pages: [Quality](https://soulcraft-org.github.io/website-crafter/), [Process](https://soulcraft-org.github.io/website-crafter/process.html), [Webseidon 3D game](https://website-crafter-game.paul-foley-account.workers.dev), and [Webseidon Project #6](https://github.com/orgs/SoulCraft-Org/projects/6).

```mermaid
flowchart LR
  P[plugin/<br/>craft-site, media, preview, stage] --> C[Desktop AI client in your repo]
  T[templates/<br/>tests, hooks, quality, process] -->|copy| R[Your site repo]
  C --> R
  R --> CI[CI: budget, origin, words, motion]
  R --> Q[Quality and Process pages]
  CI --> S[Staged previews] -->|owner says ship| L[Live site]
```

## Start in three steps

| Step | Do |
| --- | --- |
| 1 Install | Run `node tools/install.mjs` (or add the marketplace with `claude plugin marketplace add SoulCraft-Org/website-crafter` and install `website-crafter@website-crafter`) |
| 2 Copy | Run `node tools/install.mjs --scaffold <site>` or copy manually: [templates/design](templates/design/README.md) to `<site>/DESIGN.md`, [templates/tests](templates/tests/README.md) to `<site>/tests/e2e/`, [templates/hooks](templates/hooks/README.md) to `<site>/.claude/hooks/`, [templates/csp](templates/csp/README.md) to `<site>/tools/`, [templates/quality](templates/quality/README.md) to `<site>/quality/`, and [templates/process](templates/process/README.md) to `<site>/quality/process/` |
| 3 Craft | Plan each page role and signature move with `craft-site`, deploy the Webseidon preview Worker via [Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/SoulCraft-Org/website-crafter/tree/main/game), and say "stage this" before shipping |

## Folder map

| Folder | Purpose |
| --- | --- |
| `plugin/` | Distributable Webseidon plugin manifest (`0.2.1`) and seven progressive skills ([plugin/README.md](plugin/README.md)) |
| `templates/` | Copyable site starters for page tests, hooks, CSP hashing, Quality, Process, and docs ([page-roles](templates/page-roles.md), [art-record](templates/art-record.md), [pull-request](templates/pull-request.md)) |
| `game/` | Playable in-repo Webseidon 3D site-crafting game and Cloudflare Workers config ([game/README.md](game/README.md)) |
| `maps/` | Four Process maps (`media`, `stage`, `reveal`, `open`) pinned by [pack.json](pack.json) ([maps/README.md](maps/README.md)) |
| `quality/` | This repository's live Quality, Speed, Consumption, and Process configuration |
| `tools/` | Cross-platform setup installer ([tools/install.mjs](tools/install.mjs)), plugin validator, voice lint wrapper, and public exporter ([tools/export_public.py](tools/export_public.py)) |
| `tests/` | Starters, skills, pack, game, install, and privacy test suites plus good/bad fixture sites |
| `docs/` | Repository specification ([docs/SPEC.md](docs/SPEC.md)) |
| `handoff/` | Session handoff logs ([2026-11-29](handoff/2026-11-29-webseidon-handoff.md), [2026-11-24](handoff/2026-11-24-session-closeout.md)) |

## Related repos and rules

| Item | Detail |
| --- | --- |
| [SoulCraft-Org/git-crafter](https://github.com/SoulCraft-Org/git-crafter) | Pinned CI standard and Quality/Process dashboard engine |
| [SoulCraft-Org/compute-crafter](https://github.com/SoulCraft-Org/compute-crafter) | Free tiers and included credits for static hosting and media workflows |
| Licensing & privacy | No SoulCraft name, characters, or art in starters ([NOTICE](NOTICE)); see [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [PRIVACY.md](PRIVACY.md), and [GOVERNANCE.md](GOVERNANCE.md) |
