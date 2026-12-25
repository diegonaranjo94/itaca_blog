# Itaca Blog — Project Context

## Overview

Personal portfolio/blog site for Diego Naranjo. Built with Angular (standalone components, SSR, prerendering). Deployed to GitHub Pages with a custom domain.

**Angular version:** 20.3.0
**TypeScript:** 5.9.2
**Renderer:** Express SSR + static prerendering
**Source root:** `itaca/src/`

---

## Architecture

- **Standalone components** (no NgModules in use)
- **Zoneless change detection** (`provideZonelessChangeDetection()`)
- **SSR + prerendering** via `@angular/ssr` — all routes are `RenderMode.Prerender`
- **Client hydration** with event replay
- **Pure CSS** — no SCSS/SASS
- **No services layer** currently

> There are unused NgModule stub files in each feature folder (`*-module.ts`). These are artifacts from an earlier architecture and can be ignored or deleted.

---

## Project Structure

```
itaca_blog/
└── itaca/                        # Angular CLI project root
    ├── src/
    │   ├── app/
    │   │   ├── app.ts            # Root standalone component (nav, burger menu, footer)
    │   │   ├── app.css           # Global app styles (header, nav, footer, responsive)
    │   │   ├── app.html          # Root template
    │   │   ├── app.routes.ts     # Client-side routing
    │   │   ├── app.routes.server.ts  # SSR route config (all Prerender)
    │   │   ├── app.config.ts     # App bootstrap providers
    │   │   ├── home/             # Home page
    │   │   ├── about/            # About page
    │   │   ├── portfolio/        # Portfolio page (stub)
    │   │   ├── blog/             # Blog page (stub)
    │   │   └── contact/          # Contact page (stub)
    │   ├── assets/
    │   │   ├── images/           # Profile photos (ceo_laika, cto_lulo, intern/Diego)
    │   │   └── logos/            # Site logo + social icons (Instagram, LinkedIn, GitHub, YouTube)
    │   ├── styles.css            # Minimal global styles
    │   ├── main.ts               # Client bootstrap
    │   ├── main.server.ts        # Server bootstrap
    │   ├── server.ts             # Express server (port 4000)
    │   └── 404.html              # Custom 404 page
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

---

## Routes

| Path          | Component            | Status        |
|---------------|----------------------|---------------|
| `/`           | `HomeComponent`      | Active        |
| `/about`      | `AboutComponent`     | Active        |
| `/portfolio`  | `PortfolioComponent` | Stub          |
| `/blog`       | `BlogComponent`      | Stub          |
| `/contact`    | `ContactComponent`   | Stub          |

---

## Components

### `App` (`app.ts`, `app-root`)
Root shell. Manages navigation header (160px), nav bar (60px), footer (320px), and mobile burger menu. Uses Angular signals (`isMenuOpen` signal for mobile menu toggle).

### `HomeComponent` (`home/`, `app-home`)
Landing page. Minimal — flexbox container, min-height 300px.

### `AboutComponent` (`about/`, `app-about`)
About page. Presents the "team": Laika (CEO, dog), Lulo (CTO, dog), and Diego (Human Intern). Responsive grid with profile images and bios. Breakpoint at 768px, images 350px → 280px.

### `PortfolioComponent` (`portfolio/`, `app-portfolio`)
Stub — container only.

### `BlogComponent` (`blog/`, `app-blog`)
Stub — container only.

### `ContactComponent` (`contact/`, `app-contact`)
Stub — container only.

---

## Styles

**Color palette:**
- Background: black
- Text: white
- Accent / hover: `#ffd700` (gold)
- Font: Arial, sans-serif

**Responsive breakpoint:** 1024px
- Desktop: full horizontal navbar
- Mobile: hamburger menu, dropdown (250px height when open), footer becomes relative

---

## Assets

- `assets/images/ceo_laika.jpeg` — Laika CEO photo
- `assets/images/cto_lulo.jpeg` — Lulo CTO photo
- `assets/images/intern.JPG` — Diego photo
- `assets/logos/itaca_logo.png` — Full logo
- `assets/logos/itaca_logo_small.png` — Small logo (header)
- `assets/logos/instagram.png`, `linkedin.png`, `github.png`, `youtube.png` — Social icons

---

## Build & Deployment

- **Base href:** `/itaca_blog/` (GitHub Pages subdirectory)
- **CNAME:** present for custom domain
- **Output:** `dist/itaca/`
- **Dev server:** `ng serve` (inside `itaca/`)
- **Production build:** `ng build`
- **SSR server:** `node dist/itaca/server/server.mjs`

---

## Docker

The Dockerfile lives at `itaca/Dockerfile` and uses a two-stage build:

- **Stage 1 (builder):** `node:20-alpine` — installs dependencies (`npm ci`) and runs `npm run build` to produce the Angular SSR output.
- **Stage 2 (runner):** `node:20-alpine` — copies only `dist/itaca/` from the builder and runs the Express SSR server.

**Important:** `express.static` is mounted at `/itaca_blog` (not `/`) to match the base href, so assets resolve correctly.

### Commands

```bash
# Build image (run from repo root)
docker build -t itaca-blog:v1 itaca/

# Run container
docker run -p 4000:4000 itaca-blog:v1

# Stop and remove container
docker rm -f <container_id>

# Find container ID
docker ps
```

**App URL when running locally:** `http://localhost:4000/itaca_blog/`

---

## Key Angular Config Notes

- Component selector prefix: `app`
- Strict mode enabled (TypeScript + Angular templates)
- Prettier: 100-char print width, single quotes, Angular template parser for HTML
- Production budgets: initial bundle 500kB warning / 1MB error
