# Threat Model

Last verified: 2026-11-29. Covers [tools/](tools/), [templates/hooks/](templates/hooks/README.md), [plugin/](plugin/README.md), and [.github/workflows/](.github/workflows/ci.yml).

```mermaid
flowchart LR
  U[Contributor PR or prompt] --> G[Hook guards and privacy gate]
  G --> C[Pinned CI workflows]
  C --> P[Public Pages JSON and HTML]
```

## Covered assets and trust boundaries

| Asset | Boundary | Threat | Mitigation |
|---|---|---|---|
| `tools/check_plugin.py` & `tools/export_public.py` | Local and CI Python (`python3 -I`) | Malformed YAML, path traversal, or leaking matched private patterns | Isolated `-I` execution, strict allowlist globs, redacted findings (`tests/privacy.test.mjs`) |
| `templates/hooks/guards.py` | Agent shell & deploy hooks | Bypassing `deploy` or secret checks via chained shell commands | Rule table in `guards.json`, `--self-test` sample validation, force-push denies in `.claude/settings.json` |
| `plugin/skills/` | Cross-client AI prompt loading | Prompt injection or leaky branding/art in reusable skills | Plain Markdown prompts, 50-word progressive budget, tested by `tests/skills.test.mjs` |
| `.github/workflows/` | GitHub Actions runners | Mutable tag hijack, PR token write escalation, secret leakage in Pages | Full 40-hex SHA pins, read-only default token, `tests/privacy.mjs` pre-deploy gate |

## Assumptions and reversals

| Assumption | Verification | Reversal |
|---|---|---|
| Fork PRs run without `PRIVATE_TERMS` secret | `noSecretsByDesign()` skips private term regex on fork/Dependabot PRs while enforcing paths/emails | Require labeled approval before running `pages.yml` on forks |
| Actions dependencies stay pinned to SHAs | Dependabot weekly checks with 14-day cooldown plus immutable `.github/workflows/` SHA comments | Trigger manual workflow audit on any Dependabot bump |

<details>
<summary>Security response link</summary>

Report suspected bypasses or vulnerabilities privately following [SECURITY.md](SECURITY.md).

</details>
