# Project Decision Records

Architectural and tooling decisions for `kylegrealis.com`.

## 2026-12-01: Use `src/content/` Instead of `src/data/` for Static Site Data

- **Context / Problem:** The global `~/.config/git/ignore` file across the fleet ignores `data/` to prevent accidental commits of clinical or research datasets. Placing TypeScript content modules under `src/data/` caused `git add -A` to skip `lab.ts` silently, breaking CI builds.
- **Decision Taken:** Rename `src/data/` to `src/content/` and keep all structured site content (`lab.ts`) under `src/content/`.
- **Rationale & Trade-offs:** Preserves strict global clinical data hygiene without per-repo negation hacks in `.gitignore` that could drift across hosts.
- **Related Files:** `src/content/lab.ts`, `src/components/LabDialog.tsx`, `src/pages/Lab.tsx`, `src/pages/Talks.tsx`, `.gitignore`

## 2026-12-01: Replace Quarto Website with Vite + React TypeScript SPA

- **Context / Problem:** The prior Quarto + Bootstrap site carried compiled `docs/` HTML in git, felt visually tied to an academic CV template, and made smooth route-level transitions awkward.
- **Decision Taken:** Rebuild `kylegrealis.com` as a lightweight Vite 6 + React 19 + TypeScript (ES2023) SPA using Google Sans typography, default-dark `light-dark()` theming with a `<meta name="color-scheme">` toggle, `@property` directional ambient wash easing, native View Transitions, and native `<dialog closedby="any">` modals with cross-browser fallbacks. Deploy `dist/` to Cloudflare Pages via GitHub Actions while keeping `public/_redirects` and `public/static/files/` intact.
- **Rationale & Trade-offs:** Eliminates compiled HTML churn in git, keeps GitHub strictly for source storage and CI, preserves all CRAN `pkgdown` 301 redirects and subdomain isolation (`nascar.*`, `nhanes.*`, `pi5-tunnel`), and aligns the site with builder/engineering work rather than academic biostatistics.
- **Related Files:** `package.json`, `vite.config.ts`, `index.html`, `src/styles/theme.css`, `.github/workflows/publish.yml`, `.agents/skills/update-cv/scripts/cv_tool.py`
