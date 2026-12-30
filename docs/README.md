# SAPfe — SAP Field Encyclopedia

A single-file, offline-capable reference app for SAP module knowledge: 23 modules, 263 embedded entries, six elements (OS / MD / TD / BP / IP / RA), plus a Radar view for LLM-assisted gap scanning. Vanilla JS + CSS, no framework, no backend, no build dependencies.

Current version: **0.8.7h** (build `bea375ee`, MD5 `db1405a1675818fe93c842b3b7fc05ea`).

## Views

- **Cockpit** — home overview: module cards, scenario cards, the module map canvas.
- **Atlas** — module grid; the "Obsidian" module map shows integration points per link when hovering a node.
- **Radar** — six-element comparison and gap scan (LLM or mock source).
- **Codex / Tag Store** — wide Codex pages and scenario tags.

Themes: business-dark (baseline), light, and cyber. The app opens on the cyber theme each session; `Alt+T` cycles themes.
Hotkeys: `Alt+S` search, `Alt+A` Atlas, `Alt+R` Radar, `Alt+C` home, `Alt+T` theme, `Alt+L` loader.

## Layout

```
src/                only source of truth (JS is concatenated by src/_build_order.txt
                    in order; CSS is injected by src/_css_map.txt)
  css/style_0.css   layout and components
  css/style_1.css   baseline design tokens (:root / :root.light)
  css/style_2_theme.css  cyber theme overlay (:root.cyber / :root.hud)
  controller/ model/ view/ data/ + constants.js main.js hud-decor.js
index.template.html  HTML shell with CSS/JS sentinels
launch.html          splash screen
build.py             zero-dependency build -> dist/
dist/                index.html, SAPfe_v0.8.7h.html, launch.html, sapfe-version.txt
test/smoke.js        Playwright smoke checks
tools/token_guard.py bare-value guard against token baseline
data/                sample tag store (SAPfe_tags.json)
```

## Build and check

```bash
python3 build.py        # writes dist/index.html, dist/SAPfe_v0.8.7h.html, dist/launch.html, dist/sapfe-version.txt
npm run check           # build + smoke (65/65) + token_guard (11 baseline entries)
```

`test/smoke.js` needs `playwright-core` (global) and a local Chromium; it starts its own tiny static server, so do not run it over `file://`.

## Notes

- Do not edit `dist/index.html` by hand; edit `src/`, then rebuild.
- No API keys are bundled. The LLM key is entered in the Radar panel at runtime.
- Baseline `style_0.css` / `style_1.css` are shared by all themes; theme-specific work goes into `style_2_theme.css`.
- Project docs (Handoff, Product, Backlog, Coding Conventions, Data Structure, UI Design, Testing, change log, release flow and the GitHub push checklist) live alongside the deployed app in the A086 docs directory (e.g. `CHANGELOG_v0.8.7c.md`, `Handoff.md` §1.1). They are not stored in this repository.
