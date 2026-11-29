# Webseidon v0.2.1 Rebrand and Continuity Handoff   (2026-11-29, local)

```mermaid
flowchart LR
  V2["v0.2.0 + #48 + #49: 3D webseidon.glb Worker"] --> RB["v0.2.1: Webseidon Rebrand + Docs"]
  RB --> P6["Project #6 (Webseidon Board)"]
  RB --> NEXT["Future: Optional Slug Rename & Starters Evolution"]
```

| Section | Summary | Reference |
|---|---|---|
| **Done** | Bumped Codysseus pack pin to `v2.0.0` (`#48`) and shipped `webseidon.glb` (`15,918` tris) live (`#49`). Rebranded docs and manifests to **Webseidon** for `v0.2.1`. | [`docs/SPEC.md`](../docs/SPEC.md), [`game/README.md`](../game/README.md) |
| **Boards & Bugs** | Project `#6` renamed to **Webseidon** (`Done` and `Todo` feature cards reconciled); resolved silent catch bug closed in `#50` (`bug`) | [Webseidon Project #6](https://github.com/orgs/SoulCraft-Org/projects/6) |
| **Repo Slug** | GitHub repository slug `SoulCraft-Org/website-crafter` and plugin ID `website-crafter` stay intact for pin compatibility; optional slug rename tracked on Project `#6` | [`quality/targets/github.json`](../quality/targets/github.json) |
| **Next Session** | Run `python3 -I tools/check_plugin.py`, `bash tools/voice_lint.sh`, and `bash tests/engine.sh` locally before opening any new PR | [`AGENTS.md`](../AGENTS.md) |
