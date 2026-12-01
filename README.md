[![Webseidon Hero Banner](docs/webseidon-banner.png)](https://soulcraft-org.github.io/lighthouse/)

<div align="center">

[![Live Score 94 of 100](https://img.shields.io/badge/Live_Score-94%2F100-52D18C?style=for-the-badge)](https://soulcraft-org.github.io/lighthouse/)
[![3D Game webseidon.glb](https://img.shields.io/badge/3D_Game-webseidon.glb-4CC9F0?style=for-the-badge)](game/README.md)
[![Webseidon Project 6](https://img.shields.io/badge/Roadmap-Project_%236-345C96?style=for-the-badge)](https://github.com/orgs/SoulCraft-Org/projects/6)
[![7 Skills and 6 Starters](https://img.shields.io/badge/Pack-7_Skills_%2B_6_Starters-836412?style=for-the-badge)](plugin/README.md)
[![6 Desktop Apps](https://img.shields.io/badge/Desktop_Apps-6_Peers-0D1330?style=for-the-badge)](#desktop-coding-apps)
[![Apache 2.0 License](https://img.shields.io/badge/License-Apache_2.0-151C40?style=for-the-badge)](LICENSE)

</div>

![Webseidon 6-Stage Autonomous Crafting Loop](docs/webseidon-workflow.svg)

# Lighthouse (SoulCraft Building)

**Lighthouse** (`SoulCraft-Org/lighthouse`, formerly Webseidon) powers web UX budgets, Astro/Starlight starters, Playwright gates, and 3D media kit staging inside [**SoulCraft**](https://soulcraft.computer/) under [Apache-2.0](LICENSE).

| Building | Public Repo | Role in SoulCraft |
|---|---|---|
| **Lighthouse** *(this)* | `SoulCraft-Org/lighthouse` | Web UX gates, starters, Playwright budgets, and 3D game kits |
| **Tekton** | [SoulCraft-Org/tekton](https://github.com/SoulCraft-Org/tekton) | 6-app peer dispatch and US open-weight models (`Inkling`, `OLMo 3.1`, `Gemma 4`) |
| **Bastion** | [SoulCraft-Org/bastion](https://github.com/SoulCraft-Org/bastion) | GitHub CI standard and Quality/Speed/Consumption pages |
| **Pylon** | [SoulCraft-Org/pylon](https://github.com/SoulCraft-Org/pylon) | Open-weight compute catalog and `$0` spend stops |
| **Spire** | [SoulCraft-Org/spire](https://github.com/SoulCraft-Org/spire) | Cloudflare Workers, Pages, D1, and R2 edge reactor |
| **Aurelius** | [SoulCraft-Org/aurelius](https://github.com/SoulCraft-Org/aurelius) | Guided advisor and upcoming orchestrator harness |

| Pillar | What Lighthouse Enforces | Measured State (`2026-11-29`, CI run `46313007440`) |
|---|---|---|
| **Quality** | Page roles, zero layout shift, same-origin requests, pausable motion, clean copy | `93/100` Quality (`0` open bugs, `100%` fixture bad-site catch) |
| **Speed** | `<= 15 KB` gzip start-up JS, lazy WebGL `3D`, under `25,000` GLB triangles | `97/100` Speed (`15,918` tris, `1.05 MB` `webseidon.glb`) |
| **Consumption** | Progressive `7`-skill pack, `$0` open-weight media prompts, privacy-gated pages | `92/100` Consumption (`187/257` metrics read, `0` privacy findings) |

![Webseidon Quality, Speed, and Consumption Budgets](docs/webseidon-architecture.svg)

![Webseidon Live Telemetry Scorecard (94/100, CI run 46313007440, read 2026-11-29)](docs/webseidon-live-score.svg)

Live CI telemetry from [Lighthouse Quality](https://soulcraft-org.github.io/lighthouse/), [Process](https://soulcraft-org.github.io/lighthouse/process.html), and [CI run 46313007440](https://github.com/SoulCraft-Org/lighthouse/actions/runs/46313007440) (`2026-11-29`).

## Upstream engine vs customer site

| Layer | Repository | Purpose |
|---|---|---|
| Upstream engine and starters | `SoulCraft-Org/lighthouse` *(this)* | Portable skills, Playwright checks, templates, and Process maps (`media`, `stage`, `reveal`, `open`) |
| Customer site copy | `<owner>/<site>` (for example, `SoulCraft-Org/website`) | Site-specific `DESIGN.md`, `docs/page-roles.md`, pages, and `quality/config.json` pinning this pack by SHA |

## Desktop Coding Apps

| Client | How Lighthouse Loads | Mascot / Spec |
|---|---|---|
| **Antigravity** | Installs skills via `node tools/install.mjs` and reads `AGENTS.md` | [docs/SPEC.md](docs/SPEC.md) |
| **OpenCode** | Reads root `AGENTS.md` and `~/.agents/skills/lighthouse` | [plugin/README.md](plugin/README.md) |
| **Zed** | Loads shared rules and progressive `SKILL.md` guides | [plugin/assets/webseidon-icon.png](plugin/assets/webseidon-icon.png) |
| **Goose** | Reads `AGENTS.md` and `~/.agents/skills/lighthouse` | [game/README.md](game/README.md) |
| **Ollama** | Pairs open-weight coding models with `templates/tests` and `guards.py` | [tools/install.mjs](tools/install.mjs) |
| **Claude Desktop** | Installs `lighthouse@lighthouse` via `.claude-plugin/marketplace.json` | [SUPPORT.md](SUPPORT.md) |

## Quickstart

| Option | Command or Action | Details |
|---|---|---|
| **1 Install Skills (Free)** | `node tools/install.mjs --dry-run` then `node tools/install.mjs` | Writes `~/.agents/skills/lighthouse` safely (`claude plugin marketplace add SoulCraft-Org/lighthouse`) |
| **2 Copy Starters** | `node tools/install.mjs --scaffold <site>` | Copies `DESIGN.md`, `docs/page-roles.md`, `docs/art-record.md`, `.github/PULL_REQUEST_TEMPLATE.md`, Playwright specs, guard hooks, CSP hashes, `scripts/overlay`, Quality, and Process configs |
| **3 Deploy 3D Worker** | [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SoulCraft-Org/lighthouse/tree/main/game) | Launches the stateless `webseidon-game` Worker and `webseidon.glb` stage |

## Folder map

| Folder | Purpose | Reference |
|---|---|---|
| `plugin/` | Distributable Lighthouse plugin manifest (`0.2.2`), mascot icon, and seven skills | [plugin/README.md](plugin/README.md) |
| `templates/` | Template catalog indexing every page guide, guard, and starter config | [templates/README.md](templates/README.md) |
| `templates/design/` | Copyable `DESIGN.md` visual contract and anti-slop rules | [templates/design/README.md](templates/design/README.md) |
| `templates/tests/` | Playwright checks for JS budget, origin, motion, and words | [templates/tests/README.md](templates/tests/README.md) |
| `templates/hooks/` | Python session guards against unverified deploys and staging mistakes | [templates/hooks/README.md](templates/hooks/README.md) |
| `templates/csp/` | SHA-256 CSP inline script hash generator (`csp-hashes.mjs`) | [templates/csp/README.md](templates/csp/README.md) |
| `templates/overlay/` | Public-fixture vs deploy-only private-data overlay (`overlay.mjs`) | [templates/overlay/README.md](templates/overlay/README.md) |
| `templates/quality/` | Six-tab website Quality starter pinning `SoulCraft-Org/lighthouse` | [templates/quality/README.md](templates/quality/README.md) |
| `templates/process/` | Process dashboard starter loading Lighthouse's four Process maps | [templates/process/README.md](templates/process/README.md) |
| `templates/*.md` | Shared role, art record, and pull request templates | [page-roles](templates/page-roles.md), [art-record](templates/art-record.md), [pull-request](templates/pull-request.md) |
| `game/` | Playable in-repo 3D site-crafting game and Workers config | [game/README.md](game/README.md) |
| `maps/` | Four Process maps (`media`, `stage`, `reveal`, `open`) pinned by [pack.json](pack.json) | [maps/README.md](maps/README.md) |
| `quality/` | Live Quality, Process, and 3D Pages enhancer (`enhance-pages.mjs`) | [quality/enhance-pages.mjs](quality/enhance-pages.mjs) |
| `tools/` | Installer CLI, plugin validator, voice lint wrapper, and public exporter | [tools/export_public.py](tools/export_public.py) |
| `handoff/` | Continuity notes for active sessions and releases | [2026-11-29](handoff/2026-11-29-webseidon-handoff.md), [2026-11-24](handoff/2026-11-24-session-closeout.md) |

## Related repos and rules

| Item | Detail |
|---|---|
| [SoulCraft-Org/tekton](https://github.com/SoulCraft-Org/tekton) | Desktop-app-agnostic autonomous engineering pack and visual telemetry rules |
| [SoulCraft-Org/bastion](https://github.com/SoulCraft-Org/bastion) | Pinned CI standard and Quality/Process dashboard engine |
| [SoulCraft-Org/pylon](https://github.com/SoulCraft-Org/pylon) | Open-weight compute tiers and `$0` spend stops for local and cloud runs |
| [SoulCraft-Org/spire](https://github.com/SoulCraft-Org/spire) | Cloudflare Workers, Pages, D1, R2, and KV deployment guards |
| Licensing & privacy | No SoulCraft name, characters, or art in starters ([NOTICE](NOTICE)); get the full local RTS game at [SoulCraft Shop](https://soulcraft.computer/shop/) |
