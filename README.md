# ruiz-sourcing

[![CI](https://github.com/XYIANSoftware/ruiz-sourcing/actions/workflows/ci.yml/badge.svg)](https://github.com/XYIANSoftware/ruiz-sourcing/actions/workflows/ci.yml)

Personal site for Juan Ruiz, Procurement Manager at Happy Dad Hard Seltzer & Tea.
A client engagement built and maintained by [XYIAN Software](https://github.com/XYIANSoftware).

**Live:** <https://juanruiz.work>

![Home page of juanruiz.work](docs/screenshot.jpg)

## What it is

A three-page, statically generated site (Home, About, Contact) with a dark amber theme, a fixed parallax background and a mobile sidebar menu. There is no backend, no form handling and no environment configuration.

## Stack

| | |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack), React 19.3 |
| Language | TypeScript 6.0, strict (`eslint-config-next` requires below 6.1, so not 7 yet) |
| UI | PrimeReact 10.9.9 and PrimeIcons 7.0.0 (Lara Dark Amber theme; both frozen, see below), PrimeFlex 3.3.1 (pinned, see below) |
| Styling | Tailwind CSS 4 utilities plus `globals.css` |
| Runtime | Node 26 (`.nvmrc`); `engines` allows `>=24` |
| Hosting | Netlify, deployed from git |

Versions follow `package.json`; update this table when they change.

## Quick start

```bash
git clone https://github.com/XYIANSoftware/ruiz-sourcing.git
cd ruiz-sourcing
nvm use
npm ci
npm run dev
```

The dev server runs at <http://localhost:3000>.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run lint` | ESLint 10 CLI with the Next.js flat config |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | Production build; all pages are prerendered |
| `npm run start` | Serve the production build locally |

One optional environment variable: `NEXT_PUBLIC_SITE_URL` overrides the base URL used for Open Graph and canonical metadata. It defaults to `https://juanruiz.work`.

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, PrimeReact provider, metadata, Navbar/Footer
│   ├── globals.css         # Parallax background, animations, theme overrides
│   ├── page.tsx            # Home
│   ├── about/page.tsx      # About
│   └── contact/page.tsx    # Contact
├── components/
│   ├── common/             # Button, HeroSection, InfoCard, HighlightItem,
│   │                       # PageHeader, SocialLink, WelcomeSection (barrel: index.ts)
│   └── layout/             # Navbar (desktop bar + mobile Sidebar), Footer
├── constants/navigation.ts # Nav items, hero copy, company info
└── types/index.ts          # Shared interfaces and enums
public/                     # Client images (hero, avatar, icon, background, OG image)
```

## Conventions

- **PrimeReact first.** Use a PrimeReact component (Button, Card, Menubar, Sidebar) before writing custom markup, and extend it through props rather than re-implementing it.
- **Enums over magic strings.** Variants, sizes, social platforms and animation delays are enums in `src/types`.
- **Small, prop-driven components** exported through a barrel `index.ts`.
- **PrimeReact is frozen on purpose.** `primereact` 10.9.9 and `primeicons` 7.0.0 are the last MIT releases; later versions are under the PrimeUI License and are a different, unstyled library. Do not bump them. See [AGENTS.md](AGENTS.md) and [issue #8](https://github.com/XYIANSoftware/ruiz-sourcing/issues/8).
- **PrimeFlex is pinned to 3.3.1.** PrimeFlex 4 colour classes use `--p-*` variables that the PrimeReact 10 themes do not define, so they render nothing. Do not bump it until PrimeReact moves. See [issue #14](https://github.com/XYIANSoftware/ruiz-sourcing/issues/14).
- **Versioned changes.** Each change bumps `package.json` and adds a `CHANGELOG.md` entry.

## Branches, CI and deploy

- `development` is the integration branch. Feature branches (`<type>/<issue>-<slug>`) are cut from it and merged back through a pull request.
- `production` is what Netlify builds and publishes to juanruiz.work. It changes only through a pull request from `development`; Netlify builds a deploy preview for that pull request, which is the place to check a change before it goes live.
- CI (`.github/workflows/ci.yml`) runs lint, typecheck and build on every pull request and push to those branches, using the Node version from `.nvmrc`.
- Dependabot opens weekly grouped pull requests for npm packages and GitHub Actions.

Netlify detects Next.js on its own; `netlify.toml` only pins the Node version. To roll back, publish the previous deploy from the Netlify deploys list.

## License

Not open source. Copyright (c) 2025-2026 XYIAN Software, all rights reserved. The photographs, name and likeness, logos and site copy belong to the client. See [LICENSE](LICENSE).
