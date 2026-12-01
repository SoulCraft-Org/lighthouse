# Lighthouse Plugin

<p align="center">
  <img src="assets/webseidon-icon.png" alt="Lighthouse Mascot Icon" width="140">
</p>

Seven focused skills for planning, styling, testing, previewing, and staging static and Cloudflare-ready websites across desktop AI clients.

```mermaid
flowchart LR
  P[Plan roles and craft-site] --> M[Media prompts: FIBO, LTXV, Voice, Meshy]
  M --> V[site-preview visual check]
  V --> S[stage preview and ship]
```

## Skills

| Skill | When to use | Connects with |
| --- | --- | --- |
| `craft-site` | Planning a site, page roles, scripts, motion, or shipping | Page tests and Process maps |
| `prompt-fibo` | Structuring JSON prompts for Bria FIBO 2.0 and 3.0 stills | Hugging Face Spaces, `art-record` |
| `prompt-ltx` | Writing beats and camera shots for Lightricks LTX-2.5 video | Self-hosted or cloud LTXV endpoints |
| `prompt-voice` | Generating normalized open-weight speech clips and waveform JSON | Fish Audio Speech and static waveform bars |
| `prompt-meshy` | Generating and optimizing 3D GLB assets and PBR maps | Meshy MCP and WebGL viewers |
| `site-preview` | Auditing a built site across viewports and themes | Playwright headless browser |
| `stage` | Staging per-page review previews before merging | GitHub pull requests and deploy gates |

## Supported desktop clients

| Client | How skills load |
| --- | --- |
| Antigravity | Reads `skills/*/SKILL.md` progressively on demand |
| OpenCode, Goose, Ollama | Loads open-standard `SKILL.md` instructions |
| Claude Code & Claude Desktop | Installs directly via `.claude-plugin/plugin.json` |

## What it writes

| Artifact | Purpose |
| --- | --- |
| `<site>/quality/` | Website Quality, Speed, and Consumption targets |
| `<site>/tests/e2e/` | Playwright checks for JS budget, same-origin, motion, and copy |
| `<site>/.claude/hooks/` | Session guards against unverified deploys |

<details>
<summary>License and privacy links</summary>

1. Licensed under Apache-2.0 ([LICENSE](../LICENSE)).
2. Collects zero telemetry on its own ([PRIVACY.md](../PRIVACY.md)).
3. Help and troubleshooting live in [SUPPORT.md](../SUPPORT.md).

</details>
