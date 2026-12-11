# AGENTS.md — BrightMoon Project Guide

> **Note**: All updates to this file must be written in English.

## Project Overview

BrightMoon is a feature-rich static blog site built on Astro + Svelte + Tailwind CSS (versions from package.json → dependencies: astro, svelte, tailwindcss), derived from the Fuwari template with deep customization. Project version is defined in package.json → version field. Licensed under Apache 2.0.

Core features:
- **Static site generation** (optional Cloudflare Workers adapter via `CF_WORKERS=1`)
- **8-language i18n** (en / zh_CN / zh_TW / ja / ko / fr / de / ru) with client-side dictionary rendering + optional translate.js machine translation
- **Post encryption** (AES, client-side decryption via crypto-es) + optional site-wide password protection
- **Anime tracking** (local data / Bangumi API / Bilibili API, switchable via `siteConfig.anime.mode`)
- **Pagefind full-text search**
- **Swup page transition animations**
- **RSS / Atom / Sitemap / OG image generation**
- **Live2D mascot (Pio)** + sakura particle effect
- **Music player (local / online mode) / Weather widget / Calendar / Daily quote / Announcement / Timeline / Albums / Devices / Projects / Skills** (feature pages toggleable via `siteConfig.featurePages`)
- **Wallpaper system**: `banner` / `fullscreen` / `fullscreen-banner` / `none` modes with per-device position & opacity settings
- **Post list layout**: list / grid modes, switchable
- **Cookie consent / External link confirmation / Third-party analytics (GTM, Microsoft Clarity)**
- **IndexNow SEO submission**
- **Version check dialog** (upgrade notification) + **Interactive framework upgrade tool** (SHA256 verification, backup, protected file skipping)

## Build & Test Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Full build (update-anime → astro build → pagefind → optimize-images → compress-fonts → compress-dist) |
| `pnpm compress-dist` | Pre-compress dist text assets (brotli/gzip), normally run as part of `pnpm build` |
| `pnpm check` | Astro type checking |
| `pnpm type-check` | `tsc --noEmit --isolatedDeclarations` |
| `pnpm lint` | Biome check + auto-fix (`./src`) |
| `pnpm format` | Biome format only (`./src`) |
| `pnpm preview` | Preview build output |
| `pnpm lighthouse` | Lighthouse audits (auto-starts preview server, runs mobile + desktop tests, generates `lighthouse-report-mobile.html` / `lighthouse-report-desktop.html`, requires prior `pnpm build` and `CHROME_PATH`) |
| `pnpm new-post -- <filename>` | Create a new post (auto-generates frontmatter) |
| `pnpm update-anime` | Update anime data |
| `pnpm update-bangumi` | Sync data from Bangumi API |
| `pnpm update-bilibili` | Sync data from Bilibili API |
| `pnpm optimize-images` | Optimize source images (`--source`); build step uses `--dist` |
| `pnpm compress-fonts` | Font chunking (unicode-range split via cn-font-split) |
| `pnpm submit` | Submit URLs to search engines via IndexNow |
| `pnpm brightmoon-upgrade` | Interactive framework upgrade |

**Package manager: pnpm** (version pinned in `package.json` → `packageManager` field). npm/yarn are forbidden (enforced by `preinstall` script using `only-allow pnpm`).

### CI Pipeline

GitHub Actions (`.github/workflows/CI.yml`) runs on the `master` branch (push + PR, plus `workflow_dispatch`) with two jobs:
1. **Astro Check** — `pnpm astro check`
2. **Astro Build** — `pnpm astro build` (both set `ENABLE_CONTENT_SYNC=false` to skip external API calls)

Both jobs use a concurrency group (in-progress runs are cancelled) and install dependencies with `pnpm install --frozen-lockfile`.

## Project Structure

```
src/
├── config/          # Site config (defaults/ framework-maintained / user/ user overrides / index.ts deep merge)
│   ├── defaults/    # Default config values, including *-data.ts data files (overwritten on upgrade)
│   ├── user/        # User config overrides + user data files (protected during upgrade, all fields optional)
│   └── index.ts     # Deep merge entry point
├── content/
│   ├── posts/       # Blog posts (Markdown with frontmatter)
│   └── spec/        # Special pages (about / feedback / friends / sponsors)
├── components/      # Astro + Svelte components
│   ├── comment/     # Comment system (Twikoo)
│   ├── control/     # Interactive controls (pagination, back-to-top, floating TOC, buttons)
│   ├── layout/      # Layout components (RightSideBar)
│   ├── misc/        # General components (icons, image wrapper, license, share poster, fullscreen wallpaper, markdown)
│   └── widget/      # Sidebar widgets (weather, calendar, tags, categories, music player, mascot, announcement, daily quote, profile, etc.)
├── constants/       # Shared constants (constants.ts, link-presets.ts)
├── layouts/         # Page layouts (Layout.astro / MainGridLayout.astro)
├── pages/           # Route pages + API endpoints
│   ├── albums/      # Album routes ([...page].astro listing + [id]/index.astro detail)
│   ├── anime/       # Anime tracking page
│   ├── api/         # JSON API (calendar-data.json)
│   ├── diary/       # Diary page
│   ├── og/          # OG image generation ([...slug].png.ts, satori)
│   ├── posts/       # Post dynamic routes
│   ├── archive.astro / about.astro / 404.astro
│   ├── devices / feedback / friends / projects / skills / sponsors / timeline .astro  # Feature pages
│   ├── rss.xml.ts / atom.xml.ts  # Feed endpoints
│   └── robots.txt.ts
├── plugins/         # rehype/remark plugins + expressive-code plugins (custom copy button, language badge, mermaid, admonitions, GitHub cards, image width, wrap-table)
├── scripts/         # Client-side JS (theme-init, theme-optimizer, layout, banner, main-grid, bottom-breadcrumb, right-sidebar-layout, code-collapse, version-check)
├── styles/          # CSS / Stylus stylesheets (main.css, variables.styl, per-feature css)
├── utils/           # Utility functions (content-utils, album-scanner, translation-manager, i18n-dom-updater, language-utils, sakura-manager, permalink-utils, setting-utils, widget-manager, etc.)
├── i18n/            # Internationalization
│   ├── languages/   # 8 language dictionaries (de / en / fr / ja / ko / ru / zh_CN / zh_TW)
│   ├── translation.ts  # Client-side allTranslations registry (configLang → dict)
│   └── i18nKey.ts   # i18n key definitions
├── assets/          # Astro-processed assets (images)
├── types/           # TypeScript type definitions (config.ts, album.ts, crypto-es.d.ts, translate.d.ts)
├── content.config.ts # Content collection Zod schema definitions
└── env.d.ts         # Environment variable type declarations

scripts/              # Build/tool scripts in TypeScript, run directly via Node's native type-stripping (update-anime.ts, update-bangumi.ts, update-bilibili.ts, optimize-images.ts, compress-fonts.ts, new-post.ts, upgrade.ts, indexnow-submit.ts, load-env.ts, run-lighthouse.ts, compress-dist.ts)
public/               # Static assets (assets/, favicon/, images/, js/, pio/ Live2D models)
```

**Note:** There is no `src/data/` directory — all site data files (anime, devices, diary, friends, projects, skills, timeline) live as `*-data.ts` modules under `src/config/defaults/` with user overrides in `src/config/user/`.

## Code Style

### Comments

- **Comments**: Keep comments short and easy to understand

### Explicit Export Annotations (isolatedDeclarations)

- `pnpm type-check` runs `tsc --noEmit --isolatedDeclarations` over `src/**` — every exported function/method/variable must have an explicit type annotation (explicit return types; no relying on inferred exported types), otherwise it fails with TS9007/TS9008/TS9010
- Prefer reusing existing types (`CollectionEntry<"posts">`, `ExpressiveCodePlugin`, hast `Element`, config types from `src/types/config.ts`) over inventing new ones; for zod-backed collections in `src/content.config.ts`, keep the collection type consistent with the schema's inferred output so downstream `post.data` typing does not degrade
- Note: `tsc --noEmit` never emits `.d.ts`; this rule exists to keep `pnpm type-check` green, not for declaration output
- **Mandatory**: after completing any task involving TS code (including root `scripts/`), run `pnpm type-check` and confirm 0 errors before reporting done — root `scripts/` are also covered by tsconfig `include`

### Dead Code Check (Mandatory)

- After completing any coding task (bug fix, feature, refactor, deletion), **always check for leftover dead code and clean it up before reporting done**
- **Scope: traverse from the project root, not just the touched directories.** The check covers `src/` (imports/exports), `public/` (files copied verbatim — reference is by path string in code/config/CSS, not import statements), root `scripts/` (referenced by `package.json` → scripts), and config files (`astro.config.mjs`, etc.). For `public/` files, search for their path strings across `src/`, root scripts, and `public/` itself (CSS/JS may reference sibling files); dynamic loading (runtime loaders, config-driven paths) counts as a live reference
- **Check manually, file by file — do NOT rely on automated dead-code scan scripts.** Enumerate every file in the checked directories (components, utils, scripts, styles, config, etc.) and verify each one's references individually with targeted searches
- Check for: unreferenced exports/functions, orphaned components/styles/scripts/asset files, and cascade-dead code exposed by the deletion (helpers that were only used by the removed code)
- Common pitfall: Relying solely on the filename (basename) for scanning can lead to "false negatives." Always verify by checking the full import path or path string, rather than just the filename.
- Wire up unused-but-valuable exports only if a natural call site exists; otherwise delete them — do not keep dead exports "just in case"
- Verify after cleanup: `pnpm check` (0 errors) and `pnpm astro build` must both pass

### Formatting & Lint (Biome)

- **Indentation**: Tabs (not spaces)
- **Quotes**: Double quotes
- **Import sorting**: Auto-organized (`assist.actions.source.organizeImports: "on"`)
- **Lint rules**: Biome `recommended` preset + extra strict rules
  - `noParameterAssign: error`
  - `useAsConstAssertion: error`
  - `useDefaultParameterLast: error`
  - `useEnumInitializers: error`
  - `useSelfClosingElements: error`
  - `useSingleVarDeclarator: error`
  - `noUselessElse: error`
  - `noInferrableTypes: error`
  - `noUnusedTemplateLiteral: error`
  - `useNumberNamespace: error`

### File-Type Specific Rules

- **`.astro` / `.svelte`**: Relaxed `useConst`, `useImportType`, `noUnusedVariables`, `noUnusedImports` (unavoidable in framework-generated code)
- **`.d.ts`**: Relaxed `noUnusedVariables`
- **`.css`**: Allows `formatWithErrors`; disables `noUnknownAtRules` (Tailwind directives), `noDuplicateProperties`, `noUnknownProperty`, `noImportantStyles`, `noDescendingSpecificity`
- Biome `files.includes` excludes `dist/`, `node_modules/`, `src/public/`, `public/assets/js`

### CSS

- **Tailwind CSS v4** + `@tailwindcss/vite` (registered as the first Vite plugin in `astro.config.mjs` → `vite.plugins`). The old `@astrojs/tailwind` integration, `postcss.config.mjs` and `tailwind.config.cjs` have been **removed** — configuration now lives in `src/styles/main.css`
- **main.css is the Tailwind v4 entry**: `@import 'tailwindcss' source('../')` (content scanning limited to `src/`, excluding `public/`), theme config via `@theme` (breakpoints `md: 744px` / `lg: 1280px`, `font-sans` Roboto), dark mode via `@custom-variant dark (&:where(.dark, .dark *))`, hover state not gated by `@media (hover: hover)` via `@custom-variant hover (&:hover);`, and typography via `@plugin "@tailwindcss/typography"`
- Former `@layer components` classes have been converted to `@utility` (btn-card / card-base / float-panel / expand-animation etc.); in v4, `@apply` on custom `@utility` classes is legal
- **`@reference` requirement**: `<style>` blocks in Astro/Svelte components and standalone CSS files using `@apply` must include `@reference "./main.css"` (relative path), otherwise build fails with "Cannot apply unknown utility class"
- **`!important` syntax change**: v4 uses per-class suffix (`@apply font-bold!`); the v3 trailing `@apply ... !important` syntax is invalid, and class prefixes like `!hidden` become `hidden!`
- **Scale shifts**: shadow/rounded/blur scales moved down one level — `shadow(-sm)`→`shadow-sm(-xs)`, `rounded(-sm)`→`rounded-sm(-xs)`, `blur` likewise; `md/lg/xl/2xl` unchanged; `border` default color changed to `currentColor` (covered by a compatibility layer)
- **`translate-*` utilities use the independent `translate` property** (no longer write `transform`) and do not conflict with legacy `transform: ... !important` overrides; banner 30vh offset system rules use explicit `transform` declarations in pure CSS
- **Cascade layers beat selector specificity in v4**: critical layout rules (banner/sticky compensation in Layout.astro) must NOT be placed inside `@layer components`, otherwise utilities-layer `.top-4` overrides them — keep such rules outside any layer
- **`calc` + `var` must be written explicitly**: `top: calc(1rem - var(--banner-height-extend))`; the arbitrary-value form `top-[calc(...)]` with `var` is unreliable
- Stylus for partial styles (`.styl`)
- Vite `cssMinify: "lightningcss"` (verified 2026-12: current lightningcss handles `&` nesting fine and produces slightly smaller CSS than esbuild; no "Unexpected token" warnings anymore)
- Biome CSS parser with `tailwindDirectives: true`

#### Theme Color Variables (src/styles/variables.styl)

All theme colors are defined in `src/styles/variables.styl` as CSS custom properties via the Stylus `define()` mixin. Every color is hue-driven (`var(--hue)` from site config) and defined as a `[light, dark]` pair — the second value applies under `:root.dark`. **Always use these variables instead of hardcoding colors**; pick the variable that matches the component type (mapping below), do not substitute one for another.

| Variable | Usage — where it must be used |
|----------|-------------------------------|
| `--primary` | Theme accent: link text, active/highlighted text, primary button accents, focus borders, selected tabs/states |
| `--btn-content` | Text/icon color ON regular buttons and accent-colored interactive elements (inline code text reuses it) |
| `--btn-regular-bg` (-hover/-active) | Standard buttons (`btn-regular` utility), enter-blog button (`--enter-btn-bg*` aliases it); also inline code background (`--inline-code-bg`) |
| `--btn-plain-bg-hover/-active` | Plain text buttons (`btn-plain` utility) — default state is transparent, only hover/active get backgrounds |
| `--btn-card-bg-hover/-active` | Card-style buttons (`btn-card` utility) — default state uses `--card-bg` |
| `--card-bg` | Opaque card backgrounds (`card-base` utility, sidebar widgets, footer) |
| `--card-bg-transparent` | Semi-transparent card backgrounds in fullscreen wallpaper mode (`card-base-transparent` utility); falls back to `--card-bg` outside wallpaper mode |
| `--page-bg` | Page background only |
| `--float-panel-bg` | Floating panels/popovers (nav menu panel, dropdowns, settings panels — `float-panel` utility) |
| `--deep-text` | Strong/dark body text (light mode; dark mode shares it) |
| `--title-active` | Hovered/active titles (e.g. post card titles) |
| `--line-divider` | Inner card dividers / subtle borders / secondary borders (lowest contrast line color) |
| `--line-color` | General border lines |
| `--meta-divider` | Metadata separators (e.g. dots/dividers between post meta items) |
| `--content-meta` | Secondary/muted meta text (dates, categories, counts) |
| `--inline-code-bg` / `--inline-code-color` | Inline code in markdown (aliased to btn-regular bg / btn-content) |
| `--selection-bg` | Text selection background; `--codeblock-selection` aliases it for selected code lines |
| `--codeblock-bg` / `--codeblock-topbar-bg` | Code block body and its filename toolbar; `--license-block-bg` reuses codeblock bg for the license block |
| `--link-underline` / `--link-hover` / `--link-active` | Dashed link underline decoration in the `link-underline` utility — use for links, not `--primary` |
| `--scrollbar-bg` (-hover/-active) | Scrollbars (auto light/dark pairs) |
| `--color-selection-bar` | Rainbow gradient bar for the color-selection UI only (DisplaySettings); not a general decoration |
| `--display-light-icon` / `--display-dark-icon` | Show/hide light/dark theme icon variants (opacity 1/0 switch) |
| `--admonitions-color-tip/note/important/warning/caution` | GitHub admonition blocks only — fixed hues (green/blue/purple/yellow/red), NOT hue-driven; do not reuse for other accents |
| `--toc-badge-bg` / `--toc-btn-hover/-active` / `--toc-item-active` | TOC badge, floating TOC button states, and active TOC item |
| `--radius-large` | Corner radius for large cards/panels (`card-base`, `float-panel`) |
| `--content-delay` | Unified page content entrance animation delay |
| `--card-backdrop-blur` | Backdrop blur strength for transparent cards in wallpaper mode |

Rules of thumb:
- Backgrounds on interactive elements use `--btn-*-bg*`; text ON those elements uses `--btn-content`; accent text/borders use `--primary`
- Text colors: strong text → `--deep-text`, muted meta text → `--content-meta`, never use `--line-*` variables for text
- Line/border colors: pick the opacity level by purpose (divider < line < meta-divider), never use them for backgrounds
- Fixed-hue variables (admonitions) must not be repurposed for theme-tinted elements; hue-driven variables must not be used for semantic admonition colors

### Component Conventions

- Page-level components use `.astro`
- Components requiring client-side interactivity use `.svelte` (Svelte, version from `package.json` → `svelte`, runes syntax)
- Path aliases: `@/` → `src/`, `@components/` → `src/components/`, `@i18n/` → `src/i18n/`, `@utils/` → `src/utils/`, `@assets/` → `src/assets/`, `@constants/` → `src/constants/`, `@layouts/` → `src/layouts/`

### Icon Usage

Do not hand-write inline `<svg>` for icons; use the icon components below. Inline `<svg>` is reserved for custom graphics not available in icon libraries (spinners, decorative waves, progress rings, etc.).

- **`<Icon>` from `astro-icon/components` (static, preferred)**: Icon name is a build-time constant (or computed from config data during SSG). Icons are inlined as plain `<svg>` at build time — zero runtime cost, no network requests. Icon names must exist in locally installed `@iconify-json/*` packages (`material-symbols`, `fa6-brands`, `fa6-regular`, `fa6-solid`, `mdi`, `simple-icons`); unknown names fail the build. Works only in `.astro` templates.
- **`<iconify-icon>` (dynamic)**: Runtime Web Component for icon names only determined at runtime — e.g. JS-built HTML in `src/scripts/*.js`, weather icons whose name depends on live weather data, or user-configured icon fields rendered client-side. Requires the iconify-icon loader (`src/utils/icon-loader.ts` / `IconifyLoader.astro`) and may fetch from the Iconify CDN unless pre-injected.
- **Decision rule**: if the icon name is known when writing the code (or resolvable at build time), use `<Icon>`; only fall back to `<iconify-icon>` when the name is a runtime variable or the HTML is assembled in client-side JS.
- Prefer `-outline` icon variants for UI chrome (tabs, labels, buttons) to match the project's outline icon style.

### Configuration Pattern

- **Defaults**: `src/config/defaults/` (overwritten on upgrade — do not edit manually)
- **User overrides**: `src/config/user/` (protected during upgrade, all fields optional)
- **Merge entry**: `src/config/index.ts` (deep merge, business code imports from here)
- **Type definitions**: `src/types/config.ts`
- Key config groups: `featurePages` (10 page toggles), `wallpaper` (banner/fullscreen/fullscreen-banner/none modes), `postListLayout`, `translate`, `anime` (bangumi/local/bilibili modes), `musicPlayer`, `pio`, `weather`, `font`, `upgrade`

## Content Authoring

### Post Frontmatter Schema

Posts live in `src/content/posts/` and support nested directories. Schema defined in `src/content.config.ts`:

```yaml
title: string          # Required
published: date        # Required
updated: date          # Optional
draft: boolean         # Default false
description: string    # Default ""
image: string          # Cover image path, default ""
tags: string[]         # Default []
category: string       # Default "", nullable
lang: string           # Default ""
pinned: boolean        # Pin to top, default false
comment: boolean       # Default true
priority: number       # Optional sorting priority
author: string         # Default ""
sourceLink: string     # Original article URL (for reprints), default ""
licenseName: string    # Custom license name, default ""
licenseUrl: string     # Custom license URL, default ""
encrypted: boolean     # Encrypted post, default false
password: string       # Encryption password (build-time only, not exposed as plaintext to frontend)
passwordHint: string   # Password hint, default ""
alias: string          # Post alias (alternate URL)
permalink: string      # Custom permalink, higher priority than alias
prevTitle / prevSlug   # Manual "previous post" override
nextTitle / nextSlug   # Manual "next post" override
```

### Creating a New Post

```bash
pnpm new-post -- my-new-post
```

### Encrypted Posts

Set `encrypted: true` and `password: "your-password"` in frontmatter. Content is AES-encrypted at build time and decrypted client-side by user input. **The password is embedded in encrypted form in the page** — security depends on password strength. Not suitable for protecting highly sensitive content.

### Albums

Albums are **directory-scanned**, not content collections: `src/utils/album-scanner.ts` reads `public/images/albums/<album-name>/` folders at build time and merges metadata from `src/config/user/albums-data.ts` (a `Record<albumId, AlbumMetaConfig>` map, protected during upgrade). Folder name = album ID; metadata is optional (title defaults to folder name). A hidden album is set via `hidden: true` in its metadata (no longer via folder-name prefix) and is excluded from pages and the sitemap (filter in `astro.config.mjs` → sitemap integration). External-link albums (`mode: "external"`) need no local folder — the key can be any name, with a `photos` array defining each image. Album list pagination is fixed at 12 per page (`paginate` in `src/pages/albums/[...page].astro`).

## Client-side i18n & Translation

- Static UI text uses the i18n dictionary system: `src/i18n/languages/` (8 dictionaries), registered in `src/i18n/translation.ts` → `allTranslations` (configLang → dict). New languages must be added there.
- Client-side lookups go through `window.__i18n` helpers injected by MainGridLayout (`resolveLang()` / `t(key)`); unknown keys fall back: current language dict → site config language dict → empty string (never expose raw keys).
- Machine translation (translate.js) is coordinated by `src/utils/translation-manager.ts` + `i18n-dom-updater.ts`; dynamic DOM insertion must use `translationManager.translateRoot(el)`, never `window.translate.execute()` directly.
- Banner title/subtitle, post content, profile text etc. are config/content data — intentionally NOT covered by the i18n dictionary.

## Markdown Rendering Pipeline

Configured in `astro.config.mjs`:
- **remark**: math (remark-math), directives, sectionize, GitHub admonitions → directives, mermaid, custom `remarkContent`
- **rehype**: KaTeX, slug, autolink-headings, mermaid, image-width, wrap-table, components (github card / note / tip / important / caution / warning admonitions)
- **Expressive Code**: github-light/dark themes, collapsible sections, line numbers, custom language badge + copy button plugins (`src/plugins/expressive-code/`)

## Environment Variables

Copy `.env.example` to `.env`:

| Variable | Purpose |
|----------|---------|
| `INDEXNOW_KEY` | IndexNow SEO submission key |
| `INDEXNOW_HOST` | Site domain for IndexNow |
| `CF_WORKERS` | Set to any value to enable Cloudflare Workers adapter (read directly by `astro.config.mjs`, not in `.env.example`) |
| `ENABLE_CONTENT_SYNC` | Set to `false` to skip external API sync scripts (used by CI) |
| `CHROME_PATH` | Path to a Chromium-based browser (Chrome or Edge) executable, used by `pnpm lighthouse` (see `.env.example` for per-OS examples) |

**`.env` is in `.gitignore` — never commit it.**

## Deployment Steps

### Standard Static Deployment

1. `pnpm install --frozen-lockfile`
2. `pnpm build` (outputs to `dist/` directory)
3. Deploy `dist/` to any static host (Vercel / Netlify / Cloudflare Pages / GitHub Pages, etc.)

### Cloudflare Workers Deployment

1. Set environment variable `CF_WORKERS=1`
2. `pnpm build`
3. Deploy with `wrangler` (project includes `@astrojs/cloudflare` adapter and `wrangler` dependency)

### Build Pipeline Details

`pnpm build` executes the following steps in order:
1. `node scripts/update-anime.ts` — Sync anime data (skipped if `ENABLE_CONTENT_SYNC=false`)
2. `astro build` — Astro static site build (album scan happens here, URLs from `siteConfig.siteURL`)
3. `pagefind --site dist` — Generate search index
4. `node scripts/optimize-images.ts --dist` — Optimize output images
5. `node scripts/compress-fonts.ts` — Font chunking (unicode-range split via cn-font-split, outputs per-font chunk directory with `result.css` entry)
6. `node scripts/compress-dist.ts` — Pre-compress dist text assets (brotli level 11 / gzip level 9, configurable via `distCompressConfig`)

## Commit Conventions

The project does not enforce a commit message format, but the PR template (`.github/pull_request_template.md`) requires categorization:

- **Bug fix**: Non-breaking change that fixes an issue
- **New feature**: Non-breaking change that adds functionality
- **Breaking change**: Change that causes existing functionality to break
- **Other**: Custom changes

PR Checklist:
- [ ] Read the [CONTRIBUTING](https://github.com/saicaca/fuwari/blob/main/CONTRIBUTING.md) document
- [ ] Confirm PR is not for personal config changes
- [ ] Self-reviewed code
- [ ] Changes generate no new warnings

## Security Notes & Pitfalls

### Must Follow

1. **Never commit `.env` files** — They contain API keys (INDEXNOW_KEY). `.gitignore` excludes them, but double-check.
2. **Never hardcode secrets in frontend code** — All sensitive config is injected via environment variables; type declarations are in `src/env.d.ts`. Bilibili `SESSDATA` in anime config is also sensitive.
3. **Encrypted post passwords are not truly secure** — AES encryption happens at build time; ciphertext is embedded in HTML. Anyone viewing source can attempt brute-force. Only suitable for low-sensitivity content protection — **do not use for truly confidential information**.
4. **sanitize-html** — The project uses `sanitize-html` to process user-input HTML (e.g., comments). Never bypass this sanitization step.
5. **CORS configuration** — `public/_headers` sets `Access-Control-Allow-Origin: *` for RSS/Atom endpoints. Be mindful of security implications when modifying.

### Common Pitfalls

1. **Edits to `src/config/defaults/` are lost on upgrade** — All user config and data must go in `src/config/user/`; `defaults/` is framework-maintained.
2. **`content/` directory is gitignored** — When using the independent content repo mode, `/content/` is excluded. Ensure content is in the correct location.
3. **User data files live in `src/config/user/`** — `devices-data.ts`, `friends-data.ts`, `diary-data.ts`, `projects-data.ts`, `skills-data.ts`, `timeline-data.ts`, `anime-data.ts` are user data, protected during upgrade.
4. **`src/config/user/bangumi-data.json`, `bilibili-data.json`, `anime-data.json` are gitignored** — API-synced data is not version-controlled.
5. **Build-time external API calls** — `update-anime`, `update-bangumi`, `update-bilibili` scripts call external APIs. CI skips them via `ENABLE_CONTENT_SYNC=false`. Local builds may fail without network or if APIs are rate-limited.
6. **pnpm strict lockfile** — Must use `pnpm install --frozen-lockfile`; `npm` and `yarn` are not accepted.
7. **Dependabot ignores major version updates** — `.github/dependabot.yml` groups patch and minor updates; major versions are ignored and require manual handling.
8. **Swup and anchor navigation** — Swup is configured with `smoothScrolling: false` and `skipPopStateHandling` to skip anchor links. When modifying Swup config, be careful not to break anchor jump behavior.
9. **Image format** — The project heavily uses WebP and AVIF; `optimize-images.js` auto-converts.
10. **Live2D models** — `public/pio/` contains Live2D model data (moc/mtn/textures) which is large. Be mindful of build output size when modifying.
11. **Albums are filesystem-driven (local mode)** — Adding/removing local albums means adding/removing folders under `public/images/albums/`; metadata (including `hidden: true` to hide an album) lives in `src/config/user/albums-data.ts`, and hidden albums are excluded from pages and the sitemap.
12. **`trailingSlash: "always"`** — All routes end with `/`; pagination pages (`/2/`, `/3/`) are homepage variants and must be handled by path helpers (e.g. `isHomeOrPaginatedHome()`), not exact `/` checks.
13. **Tailwind v4 migration pitfalls (official `@tailwindcss/upgrade` tool mis-edits)** — After any future run of the migration tool, check and fix:
    - `@utility` rules may be generated as self-referencing dead loops (e.g. `card-shadow { @apply card-shadow; }`) — fix manually
    - Ordinary CSS rules like `#toc a.visible div:last-child` may be wrongly converted to `@utility visible` (hijacking the built-in visibility utility, plus `#toc &a` losing its space becoming an unmatchable `.visiblea`), breaking TOC active-item theming — restore as plain CSS; audit any `@utility` whose name collides with built-in Tailwind utilities (`visible`, `active`, etc.)
    - `top-[calc(1rem_-_--var)]` gets converted to invalid `top-[calc(1rem---var)]` (var unwrapped) — rewrite as explicit `top: calc(1rem - var(...))`
    - `FloatingTOC` intersection observer thresholds may be wrongly modified — restore `threshold: [0.15, 0.3, 0.5, 0.7, 0.9]` and `rootMargin: "-80px 0px -70% 0px"` for accurate scroll-activated highlighting
14. **Astro auto-loads all styles in `src/styles/`** — Every css/styl file in that directory is injected into all pages without import; orphan files also take effect globally. Add global styles there deliberately.
15. **Tailwind v4 `@media (hover: hover)` gating** — v4 compiles `hover:`/`group-hover:` into `@media (hover: hover)` by default, so touch devices never trigger hover states; the project globally disables this gating via `@custom-variant hover (&:hover);` in main.css (compiled CSS must contain zero `@media(hover:hover)` except Fancybox's own).

## Dependency Update Strategy

- **Dependabot**: `.github/dependabot.yml` — monthly checks, groups patch + minor updates into grouped PRs; major versions are ignored and require manual evaluation
- **Upgrade tool**: `pnpm brightmoon-upgrade` provides interactive framework upgrade with:
  - SHA256 hash verification for download integrity
  - Full project backup before upgrade
  - Protected files (never overwritten): `src/config/user/**`, `src/content/**`, `src/assets/images/**`, `public/assets/` user dirs (anime / css / desktop-banner / font / home / mobile-banner), `public/favicon/**`, `public/images/**`, `public/pio/**`, `.env`, `.vscode/**`, `.npmrc` — list maintained in `src/config/defaults/upgrade.ts`
  - Rollback prevention detection
