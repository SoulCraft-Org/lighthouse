# website-crafter spec

Website Crafter ships a desktop-app-agnostic plugin plus copyable starters. It enforces page roles, start-up JavaScript budgets, same-origin links, pausable motion, clean copy, and staged shipping.

| Row | Spec |
|---|---|
| Purpose | Package website engineering rules as progressive skills and starters for external site repos (`README.md`) |
| Inputs | Built site pages, `templates/*/config.json`, `templates/hooks/guards.json`, `maps/*.json`, and `tools/export_rules.json` |
| Outputs | Installable plugin `website-crafter@website-crafter`, six starter folders, four Process maps, and allow-listed public exports |
| Interfaces | Seven skills (`craft-site`, `prompt-fibo`, `prompt-ltx`, `prompt-meshy`, `prompt-voice`, `site-preview`, `stage`), four Playwright specs, `guards.py`, and `tools/*.py` |
| Verification | Run `check_plugin.py --self-test`, `check_plugin.py`, `voice_lint.sh`, `guards.py --self-test`, `export_public.py --self-test`, `tests/engine.sh`, and `tests/privacy.test.mjs` |
| Fixture CI | Standard CI verifies `templates/tests/*.spec.ts` pass against `tests/fixture/good` and fail against `tests/fixture/bad` via `check-bad.mjs` |
| Status | Preparing `v0.2.0` release off `main`: cross-platform installer (`tools/install.mjs`), Cloudflare game workflow (`.github/workflows/deploy-game.yml`), and `v0.1.1` baseline shipped |

```mermaid
flowchart LR
  PL["plugin/skills"] --> CL["Agent in site repo"]
  TP["templates/"] -->|copy| SR["site repo"]
  CL --> SR
  MP["maps/ + pack.json"] --> QP["Quality & Process"]
  SR --> CI["CI: budget, origin, motion, words"]
  CI --> ST["staged previews"] -->|owner ships| LV["live site"]
  SR -->|tools/export_public.py| PUB["clean public export"]
```

## Authoritative files

| File | Defines |
|---|---|
| `AGENTS.md` | Build commands, DCO shipping rules, brand neutrality, and writing constraints |
| `plugin/skills/` | Seven portable agent skills (`craft-site`, `prompt-fibo`, `prompt-ltx`, `prompt-meshy`, `prompt-voice`, `site-preview`, `stage`) |
| `templates/tests/*.spec.ts` | Start-up budget, same-origin requests, pausable motion, and word lint checks |
| `templates/hooks/guards.py` | Hook rule evaluator and self-test harness |
| `tools/` | Cross-platform setup CLI (`tools/install.mjs`), manifest/frontmatter check, voice lint wrapper, and public repo exporter |
| `game/` | Interactive in-repo 3D site-crafting game and Cloudflare Worker (`game/README.md`) |
| `.github/workflows/ci.yml` | Short checks, standard fixture Playwright tests, and pinned Git Crafter version |
| `.github/workflows/deploy-game.yml` | Game unit tests, keyless Wrangler dry-run on PRs, and Cloudflare Workers deploy on `main` |

## Out of scope

| Item | Rule |
|---|---|
| SoulCraft branding | Never include SoulCraft names, characters, or private art inside `templates/` or `plugin/skills/` ([NOTICE](../NOTICE)) |
| Site art direction | Prompt skills keep `<style block>` placeholders for each adopter site |
