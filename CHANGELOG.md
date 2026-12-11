# Changelog

All notable changes to `kylegrealis.com` are documented in this file.

## [Development]

### Added
- Added Linux-first `Grabby + talk-cleanup` Lab showcase entry with optional preview figure support in `LabDialog` and a direct `Talk Cleanup Skill` download button backed by `shared-agent-skills` rolling releases.

### Changed
- Updated legacy `agy-discord` references in Lab and Home to `agy-bridge` reflecting the Slack Bolt Socket Mode and Discord split.

### Fixed
- Eliminated Home/Lab route transition jumpiness by pinning `.site-header`, crossfading the `root` viewport 1:1, moving `scrollTo(0, 0)` inside `startViewTransition`, adding `scrollbar-gutter: stable`, and reserving explicit image dimensions in `LabDialog`.

## [2.0.0] - 2026-12-01

### Added
- Vite 6 + React 19 + TypeScript (ES2023) single-page application using Google Sans Flex and Google Sans Code.
- Default dark mode with clean light/dark toggle backed by `<meta name="color-scheme">` and CSS `light-dark()`.
- Route-reactive canvas tints, smooth `@property` directional ambient easing, and native View Transitions across Home, Lab, and Talks.
- Filterable Lab showcase (`Agents`, `Edge & Infra`, `Open Source`) with native top-layer `<dialog>` architecture views and cross-browser fallbacks.
- Editorial hairline Home index, per-route document titles, and scroll-aware frosted sticky header.
- Project decision log (`DECISIONS.md`) and changelog (`CHANGELOG.md`).

### Changed
- Migrated GitHub Actions Cloudflare Pages workflow (`.github/workflows/publish.yml`) from Quarto (`docs/`) to Node 22 + Vite (`dist/`).
- Updated `update-cv` skill (`cv_tool.py` and `SKILL.md`) to target `public/static/files/` and cache-bust CV links in React pages.
- Moved static assets and `_redirects` into `public/` and structured site content into `src/content/lab.ts`.

### Removed
- Legacy Quarto project files (`_quarto.yml`, `*.qmd`, `styles.scss`, `docs/`, `kyleGrealis.github.io.Rproj`) and LinkedIn links.

### Fixed
- Renamed `src/data/` to `src/content/` so fleet-wide global `data/` gitignore rules never drop TypeScript content modules in CI.
- Untracked and ignored `tsconfig.tsbuildinfo` and Python `__pycache__/` artifacts.

## [1.0.0] - 2026-11-09

### Added
- Repo-scoped `update-cv` skill with CV cache-busting and circular profile favicon.
- Cloudflare Pages deployment via `wrangler-action` and `_redirects` for CRAN `pkgdown` documentation sites (`froggeR`, `sumExtras`, `nascaR.data`, `nhanesdata`).
- Initial Quarto portfolio with Home, R Packages, Shiny Apps, and Presentations pages.
