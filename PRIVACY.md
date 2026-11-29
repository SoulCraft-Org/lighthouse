# Privacy

Website Crafter runs locally inside your desktop coding client and publishes only sanitized Quality and Process metrics via CI.

| Surface | What it reads | What leaves the machine |
|---|---|---|
| Plugin skills (`plugin/skills/`) | Repository files and local build outputs in your session | Nothing transmitted by the plugin itself |
| Quality CI (`quality/`) | Public git history, GitHub API counts, and starter checks | Only aggregated counts on GitHub Pages |
| Privacy gate (`tests/privacy.mjs`) | Collected `run.json` and `dist/` HTML before upload | Blocks `/Users/`, emails, account names, and `PRIVATE_TERMS` |
| Hook guards (`templates/hooks/`) | Planned tool commands matching rules in `<site>/.claude/hooks/` | Stays local inside the active coding session |

## Redaction rules

| Rule | Enforcement |
|---|---|
| Local-only metrics (`local-files`) | Excluded from CI runs and verified absent by `tests/privacy.mjs` |
| Personal home paths and emails | Fail the Pages build if matched in JSON or HTML |
| Secret tokens and credentials | Blocked on commit by GitHub push protection and locally via client/session guards |

<details>
<summary>How telemetry stays local</summary>

Desktop client probes marked `needs: "local-files"` run only when invoked locally with `--local`. Automated CI runs with `--ci` and never uploads workstation paths or session logs.

</details>
