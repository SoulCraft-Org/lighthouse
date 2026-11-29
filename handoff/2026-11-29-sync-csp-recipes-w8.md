# Sync CSP Hasher, Voice Prompting & UI Patterns   (2026-11-29, no pod, local)

**Proven.**

- `tests/pack.test.mjs`, `tests/privacy.test.mjs`, `tests/skills.test.mjs`, and `tests/starters.test.mjs` passed `17/17` against local `git-crafter`.
- `templates/hooks/guards.py --self-test` (`41` samples), `tools/export_public.py --self-test`, and `tools/voice_lint.sh` passed cleanly with zero blocking findings.
- `templates/csp/csp-hashes.mjs` verified SHA-256 digest extraction and `--check` parity against `tests/fixture/good`.

**How.**

- Added `templates/csp/csp-hashes.mjs` and `templates/csp/README.md` providing a zero-dependency quote-aware SHA-256 inline script CSP hasher without HTML regexes.
- Added `plugin/skills/prompt-voice/SKILL.md` (`#30`) for `fishaudio/fish-speech` open-weight speech generation, loudness verification, and `48`-bin peak JSON sidecars, plus three `plugin/evals/voice-*` test cases.
- Updated `plugin/skills/prompt-fibo/SKILL.md`, `plugin/skills/prompt-ltx/SKILL.md` (`#29`), `plugin/skills/craft-site/SKILL.md`, `plugin/README.md`, and `README.md` with ZeroGPU Space recipes, explicit gaze cues, click-to-mount AR `<model-viewer>`, and accessible wrapper rules. Kept all `<style block>` placeholders and zero SoulCraft branding per `NOTICE`.

**Owed.**

- Verify GitHub public CI checks (`ci / short`, `ci / ci-ok`, `pages`, `CodeQL`), merge pinned SHA, and close `#29`, `#30`, `PVTI_lADOFHZLOs4Bs9j4zhMxob4`.
