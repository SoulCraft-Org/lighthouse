[![Webseidon Hero Banner](docs/webseidon-banner.png)](https://soulcraft-org.github.io/webseidon/)

<div align="center">

[![Live Score 94 of 100](https://img.shields.io/badge/Live_Score-94%2F100-52D18C?style=for-the-badge)](https://soulcraft-org.github.io/webseidon/)
[![3D Game webseidon.glb](https://img.shields.io/badge/3D_Game-webseidon.glb-4CC9F0?style=for-the-badge)](game/README.md)
[![Webseidon Project 6](https://img.shields.io/badge/Roadmap-Project_%236-345C96?style=for-the-badge)](https://github.com/orgs/SoulCraft-Org/projects/6)
[![7 Skills and 6 Starters](https://img.shields.io/badge/Pack-7_Skills_%2B_6_Starters-836412?style=for-the-badge)](plugin/README.md)
[![6 Desktop Apps](https://img.shields.io/badge/Desktop_Apps-6_Peers-0D1330?style=for-the-badge)](#desktop-coding-apps)
[![Apache 2.0 License](https://img.shields.io/badge/License-Apache_2.0-151C40?style=for-the-badge)](LICENSE)

</div>

![Webseidon 6-Stage Autonomous Crafting Loop](docs/webseidon-workflow.svg)

# Webseidon

**Webseidon** (`web-SY-dun`, formerly Website Crafter) helps desktop AI clients craft fast, quiet, verified websites with progressive skills, site starters, Playwright gates, and a 3D game. Published by [SoulCraft-Org](https://github.com/SoulCraft-Org) under [Apache-2.0](LICENSE).

| Pillar | What Webseidon Enforces | Measured State (`2026-11-29`, CI run `46313007440`) |
|---|---|---|
| **Quality** | Page roles, zero layout shift, same-origin requests, pausable motion, clean copy | `93/100` Quality (`0` open bugs, `100%` fixture bad-site catch) |
| **Speed** | `<= 15 KB` gzip start-up JS, lazy WebGL `3D`, under `25,000` GLB triangles | `97/100` Speed (`15,918` tris, `1.05 MB` `webseidon.glb`) |
| **Consumption** | Progressive `7`-skill pack, `$0` open-weight media prompts, privacy-gated pages | `92/100` Consumption (`187/257` metrics read, `0` privacy findings) |

![Webseidon Quality, Speed, and Consumption Budgets](docs/webseidon-architecture.svg)

![Webseidon Live Telemetry Scorecard (94/100, CI run 46313007440, read 2026-11-29)](docs/webseidon-live-score.svg)

Live CI telemetry from [Webseidon Quality](https://soulcraft-org.github.io/webseidon/), [Process](https://soulcraft-org.github.io/webseidon/process.html), and [CI run 46313007440](https://github.com/SoulCraft-Org/webseidon/actions/runs/46313007440) (`2026-11-29`).

## Desktop Coding Apps

| Client | How Webseidon Loads | Mascot / Spec |
|---|---|---|
| **Antigravity** | Installs skills via `node tools/install.mjs` and reads `AGENTS.md` | [docs/SPEC.md](docs/SPEC.md) |
| **OpenCode** | Reads root `AGENTS.md` and `~/.agents/skills/webseidon` | [plugin/README.md](plugin/README.md) |
| **Zed** | Loads shared rules and progressive `SKILL.md` guides | [plugin/assets/webseidon-icon.png](plugin/assets/webseidon-icon.png) |
| **Goose** | Reads `AGENTS.md` and `~/.agents/skills/webseidon` | [game/README.md](game/README.md) |
| **Ollama** | Pairs open-weight coding models with `templates/tests` and `guards.py` | [tools/install.mjs](tools/install.mjs) |
| **Claude Desktop** | Installs `webseidon@webseidon` via `.claude-plugin/marketplace.json` | [SUPPORT.md](SUPPORT.md) |

## Quickstart

| Option | Command or Action | Details |
|---|---|---|
| **1 Install Skills (Free)** | `node tools/install.mjs --dry-run` then `node tools/install.mjs` | Writes `~/.agents/skills/webseidon` safely (`claude plugin marketplace add SoulCraft-Org/webseidon`) |
| **2 Copy Starters** | `node tools/install.mjs --scaffold <site>` | Copies `DESIGN.md`, Playwright specs, guard hooks, CSP hashes, Quality, and Process configs |
| **3 Deploy 3D Worker** | [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/SoulCraft-Org/webseidon/tree/main/game) | Launches the stateless `webseidon-game` Worker and `webseidon.glb` stage |
| **Webseidon Pro (`$99`)** | Signed macOS `.pkg` installer built from release tags (`webseidon-pro`) | Zero locked features; identical open-source engine ([NOTICE](NOTICE)) |

## Folder map

| Folder | Purpose | Reference |
|---|---|---|
| `plugin/` | Distributable Webseidon plugin manifest (`0.2.2`), mascot icon, and seven skills | [plugin/README.md](plugin/README.md) |
| `templates/design/` | Copyable `DESIGN.md` visual contract and anti-slop rules | [templates/design/README.md](templates/design/README.md) |
| `templates/tests/` | Playwright checks for JS budget, origin, motion, and words | [templates/tests/README.md](templates/tests/README.md) |
| `templates/hooks/` | Python session guards against unverified deploys and staging mistakes | [templates/hooks/README.md](templates/hooks/README.md) |
| `templates/csp/` | SHA-256 CSP inline script hash generator (`csp-hashes.mjs`) | [templates/csp/README.md](templates/csp/README.md) |
| `templates/quality/` | Six-tab website Quality starter pinning `SoulCraft-Org/webseidon` | [templates/quality/README.md](templates/quality/README.md) |
| `templates/process/` | Process dashboard starter loading Webseidon's four Process maps | [templates/process/README.md](templates/process/README.md) |
| `templates/*.md` | Shared role, art record, and pull request templates | [page-roles](templates/page-roles.md), [art-record](templates/art-record.md), [pull-request](templates/pull-request.md) |
| `game/` | Playable in-repo Webseidon 3D site-crafting game and Workers config | [game/README.md](game/README.md) |
| `maps/` | Four Process maps (`media`, `stage`, `reveal`, `open`) pinned by [pack.json](pack.json) | [maps/README.md](maps/README.md) |
| `quality/` | Live Quality, Process, and 3D Pages enhancer (`enhance-pages.mjs`) | [quality/enhance-pages.mjs](quality/enhance-pages.mjs) |
| `tools/` | Installer CLI, plugin validator, voice lint wrapper, and public exporter | [tools/export_public.py](tools/export_public.py) |
| `handoff/` | Continuity notes for active sessions and releases | [2026-11-29](handoff/2026-11-29-webseidon-handoff.md), [2026-11-24](handoff/2026-11-24-session-closeout.md) |

## Related repos and rules

| Item | Detail |
|---|---|
| [SoulCraft-Org/codysseus](https://github.com/SoulCraft-Org/codysseus) | Desktop-app-agnostic autonomous engineering pack and visual telemetry rules |
| [SoulCraft-Org/git-crafter](https://github.com/SoulCraft-Org/git-crafter) | Pinned CI standard and Quality/Process dashboard engine |
| [SoulCraft-Org/compute-crafter](https://github.com/SoulCraft-Org/compute-crafter) | Free tiers and included credits for static hosting and media workflows |
| Licensing & privacy | No SoulCraft name, characters, or art in starters ([NOTICE](NOTICE)); see [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [PRIVACY.md](PRIVACY.md), and [GOVERNANCE.md](GOVERNANCE.md) |
