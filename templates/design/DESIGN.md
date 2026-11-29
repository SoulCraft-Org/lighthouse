# `<site>` Design Tokens

Copy this file to `<site>/DESIGN.md` and replace every `<placeholder>` token before generating page components or `<style block>` prompts.

```mermaid
flowchart LR
  D["DESIGN.md tokens"] --> C["CSS variables & WCAG pairs"]
  D --> P["Prompt style block & anti-slop copy"]
  C --> T["tests/e2e Playwright checks"]
```

## Palette Roles

| Role | Light Token | Dark Token | Min Contrast Target | Use |
|---|---|---|---|---|
| Ground | `<#ffffff>` | `<#0f172a>` | Surface base | Page background |
| Surface | `<#f8fafc>` | `<#1e293b>` | Distinct card elevation | Cards and panels |
| Text | `<#0f172a>` | `<#f8fafc>` | `>= 4.5:1` on ground | Headings and body copy |
| Muted text | `<#475569>` | `<#94a3b8>` | `>= 4.5:1` on ground | Captions and metadata |
| Accent | `<#2563eb>` | `<#60a5fa>` | `>= 4.5:1` on links, `>= 3:1` on UI | Links and primary buttons |
| Border | `<#e2e8f0>` | `<#334155>` | Subtle divider only | Hairlines, never body text |

## Typography, Spacing & Motion

| Token | Value | Rule |
|---|---|---|
| Display / Body fonts | `<Display font>`, `<Body font>` | Open-licensed web fonts with preloaded weights |
| Spacing base | `4 px` (`4, 8, 16, 24, 48`) | Consistent vertical rhythm across breakpoints |
| Radii | `<8 px>` cards, `<6 px>` controls | One sharp or rounded vocabulary site-wide |
| Motion cap | `<= 250 ms` UI transitions | Honor `prefers-reduced-motion` and a `Pause motion` toggle |
