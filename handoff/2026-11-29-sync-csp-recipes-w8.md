# Sync CSP Hasher, Voice Prompting & UI Patterns   (2026-11-29, no pod, local)

```mermaid
flowchart LR
  CSP["csp-hashes.mjs"] --> T["tests/csp.test.mjs & starters"]
  PV["prompt-voice (#30) + 3 evals"] --> SK["plugin/skills/"]
  F["prompt-fibo & prompt-ltx (#29)"] --> SK
```

| Section | Summary | Target / Ref |
|---|---|---|
| **Proven** | `17/17` suite tests, `41` guard samples, `export_public.py`, `voice_lint.sh`, and `csp-hashes.mjs --check` passed | `tests/`, `templates/csp/csp-hashes.mjs` |
| **How** | Added quote-aware CSP hasher, Fish Audio `prompt-voice` skill + 3 evals, ZeroGPU Space recipes, `<model-viewer>`, and accessible wrappers | `#29`, `#30`, `NOTICE` clean |
| **Owed** | Verify GitHub public CI checks, merge pinned SHA, close `#29` and `#30` | Merged in `#37` (`1648d50`) |
