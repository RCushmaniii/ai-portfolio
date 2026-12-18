# AI Portfolio

![Next.js](https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![React 19](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vercel](https://img.shields.io/badge/Vercel-000?style=flat-square&logo=vercel)

> A bilingual (EN/ES) static portfolio system that aggregates project data from GitHub repositories and renders a professional, filterable showcase with SEO optimization and WebP images.

**Live Demo:** [ai-portfolio-cushlabs.vercel.app](https://ai-portfolio-cushlabs.vercel.app/)

## Screenshots

![Screenshot 1](public/images/portfolio-01.webp)
![Screenshot 2](public/images/portfolio-02.webp)
![Screenshot 3](public/images/portfolio-03.webp)
![Screenshot 4](public/images/portfolio-04.webp)
![Screenshot 5](public/images/portfolio-05.webp)
![Screenshot 6](public/images/portfolio-06.webp)
![Screenshot 7](public/images/portfolio-07.webp)
![Screenshot 8](public/images/portfolio-08.webp)
![Screenshot 9](public/images/portfolio-09.webp)
![Screenshot 10](public/images/portfolio-10.webp)

## Overview

AI Portfolio is a Next.js application that powers a standalone project showcase built from the same project files as [cushlabs.ai](https://cushlabs.ai). Rather than maintaining portfolio content in a CMS or database, each GitHub repository contains a `PORTFOLIO.md` file with structured YAML frontmatter. A sync script fetches these files, validates them with Zod, enriches the data with GitHub API metadata (stars, forks, language, topics), and generates a static JSON file consumed at build time.

The result is a fast, reliable portfolio site with zero runtime API dependencies. Content updates happen through a simple workflow: edit `PORTFOLIO.md` in any repo, run the sync script, and deploy.

The interface supports category filtering, multiple sort options, dark mode, and responsive project detail pages with image carousels and markdown rendering.

## The Challenge

Maintaining a portfolio across dozens of GitHub repositories creates a content management problem. Project descriptions, tech stacks, screenshots, and status information live in different places — some in READMEs, some in repo descriptions, some nowhere. Keeping a separate portfolio site in sync with evolving projects requires manual updates that inevitably fall behind.

The goal was a system where portfolio content lives alongside the code it describes, stays version-controlled, and feeds automatically into a professional display layer.

## The Solution

Each repository owns its own portfolio entry through a `PORTFOLIO.md` file at the repo root. This file contains structured YAML frontmatter (title, category, tech stack, problem/solution, metrics) plus optional markdown prose for detailed writeups.

A TypeScript sync script orchestrates the data pipeline: it queries the GitHub API for all repositories, fetches and parses each `PORTFOLIO.md`, validates the data through a Zod schema with backward-compatible transforms, enriches entries with live GitHub metadata, and outputs a single `portfolio.json` consumed at build time.

On the display side, Next.js App Router serves statically-generated pages. A server component loads the JSON at build time, while client components handle interactive filtering and sorting through URL search parameters — making filter state shareable and bookmarkable.

## Technical Highlights

- **Static JSON pipeline**: Sync scripts fetch from GitHub API at development time, avoiding runtime API calls, rate limits, and latency
- **Sync issue notifications**: The sync script tracks errors (403s, validation failures) and quality warnings (missing fields), then reports them as GitHub Issues with deduplication, auto-close on clean runs, and non-fatal fallback — so problems never go unnoticed
- **Zod schema with transforms**: Backward-compatible validation normalizes old and new PORTFOLIO.md field formats automatically
- **Server/client component split**: Pages load data server-side via `fs`; filtering runs client-side via pure functions in `filters.ts`
- **URL-driven state**: Category and sort selections stored in search params for shareable, bookmarkable filtered views
- **Order override system**: A `portfolio-order.json` config controls display priority and featured badges without code changes
- **Bilingual (EN/ES)**: Full internationalization with middleware-based locale routing, per-locale `<html lang>`, and descriptive bilingual (`alt_en`/`alt_es`) image alt text
- **R2 CDN assets**: Project thumbnails and hero images resolve to a Cloudflare R2 store (`cdn.cushlabs.ai`) with a branded fallback card — no broken images
- **Instant client-side search**: Results filter as you type while the URL syncs debounced for shareable links
- **SEO optimized**: Dynamic sitemap with `hreflang` alternates, robots.txt, JSON-LD structured data (Organization, BreadcrumbList, SoftwareApplication), canonical URLs, Open Graph + Twitter cards
- **Dark mode**: System-preference-aware theme switching via `next-themes`
- **Resilient sync**: Tolerant YAML parsing recovers malformed frontmatter (logged, never silently dropped); disabled repos skip cleanly
- **shadcn/ui components**: Accessible, Tailwind-native UI components with consistent design tokens

## Getting Started

### Prerequisites

- Node.js >= 20 LTS
- pnpm (package manager)
- GitHub Personal Access Token with `public_repo` scope

### Installation

```powershell
git clone https://github.com/RCushmaniii/ai-portfolio.git
cd ai-portfolio
pnpm install
```

### Environment Variables

Copy the example file and add your GitHub token:

```powershell
cp .env.example .env
```

| Variable               | Required        | Description                          |
| ---------------------- | --------------- | ------------------------------------ |
| `GITHUB_TOKEN`         | Yes (sync only) | Personal access token for GitHub API |
| `NEXT_PUBLIC_SITE_URL` | No              | Base URL for OG images               |

### Running Locally

```powershell
# Sync portfolio data from GitHub
pnpm sync

# Start development server
pnpm dev
```

The site runs at `http://localhost:3000`. The portfolio grid is at `/portfolio`.

### Building for Production

```powershell
pnpm build
pnpm start
```

## Project Structure

```
ai-portfolio/
├── content/
│   ├── portfolio.json           # Generated data (never edit manually)
│   └── portfolio-order.json     # Display order & featured overrides
├── scripts/
│   ├── sync-portfolio.ts        # GitHub → JSON sync (main)
│   ├── sync-local.ts            # Local file sync (dev)
│   ├── sync-images.ts           # Image discovery
│   └── generate-portfolio.ts    # PORTFOLIO.md generator
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Pass-through root (html/lang lives per-locale)
│   │   ├── sitemap.ts           # Dynamic sitemap with i18n alternates
│   │   ├── robots.ts            # Robots.txt (allow all)
│   │   └── [locale]/
│   │       ├── layout.tsx       # Locale layout (html lang, metadata, JSON-LD)
│   │       ├── page.tsx         # Home page
│   │       ├── featured/        # Featured projects page
│   │       └── portfolio/
│   │           ├── page.tsx     # Portfolio grid
│   │           └── [slug]/      # Project detail (JSON-LD)
│   ├── components/
│   │   ├── JsonLd.tsx           # Reusable JSON-LD structured data
│   │   ├── portfolio/           # Portfolio-specific components
│   │   └── ui/                  # shadcn/ui (generated)
│   ├── i18n/                    # Internationalization (EN/ES)
│   └── lib/
│       └── portfolio/
│           ├── loader.ts        # Server-side data loading
│           ├── schema.ts        # Zod validation & transforms
│           ├── types.ts         # TypeScript interfaces
│           └── filters.ts       # Client-safe filter functions
└── docs/                        # Architecture & lessons learned
```

## Deployment

The project deploys to Vercel with a git-push workflow:

```powershell
# Full deploy flow
pnpm sync                              # Update portfolio.json from GitHub
git add content/portfolio.json
git commit -m "Sync portfolio data"
git push                                # Triggers Vercel auto-deploy
```

The sync script runs locally (or in CI) before deployment. The build itself requires no API access — it reads the pre-synced JSON.

## Sync Issue Notifications

The sync script doesn't just log to stdout — it tracks problems and reports them as GitHub Issues so nothing gets lost when running unattended or in CI.

**What gets tracked:**

| Level   | Examples                                                                    |
| ------- | --------------------------------------------------------------------------- |
| Error   | 403 Forbidden (token access), invalid PORTFOLIO.md frontmatter              |
| Warning | Missing tagline, thumbnail, tech stack, problem description, or screenshots |

**How it works:**

1. During sync, errors and warnings are collected into a `syncIssues[]` array
2. After writing `portfolio.json`, the script checks the array
3. If issues exist → creates or updates a GitHub Issue labeled `portfolio-sync`, grouped by repo with error/warning sections and actionable fix instructions
4. If no issues → auto-closes any open `portfolio-sync` issue with a resolution comment
5. Deduplication ensures only one issue exists at a time (searches by label, falls back to title prefix)
6. All reporting is non-fatal — if GitHub Issue creation fails, the sync still completes normally

**Example issue output:**

```markdown
## Errors (1)

### `some-repo`

- 403 Forbidden — token lacks access to this repo

## Warnings (2)

### `mazebreak-trello`

- Missing problem/challenge description

### `mazebreak-wiki`

- Missing problem/challenge description

## How to Fix

- **403 Forbidden**: Check that your GITHUB_TOKEN has public_repo scope...
- **Missing fields**: Add the missing content to the repo's PORTFOLIO.md...
```

## Results

**Portfolio System:**

- 35 active projects displayed across 9 categories
- Content managed entirely through PORTFOLIO.md files in source repositories
- Zero runtime API calls — fully static, sub-second page loads
- Featured project highlighting and priority-based ordering without code changes

**Technical Demonstration:**

- End-to-end TypeScript with strict mode and Zod validation at the data boundary
- Clean server/client component architecture in Next.js 16 App Router
- URL-driven filter state for shareable, bookmarkable views
- Backward-compatible schema transforms for evolving data formats

## Contact

**Robert Cushman**
Business Solution Architect & Full-Stack Developer
Guadalajara, Mexico

📧 info@cushlabs.ai
🔗 [GitHub](https://github.com/RCushmaniii) • [LinkedIn](https://linkedin.com/in/robert-cushman3) • [Portfolio](https://cushlabs.ai)

## License

© 2026 Robert Cushman. All rights reserved.

---

_Last Updated: 2026-06-28_
