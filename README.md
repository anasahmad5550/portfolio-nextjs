# Portfolio — Anas Ahmad

A single-page portfolio site built with **Next.js**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. It presents profile, experience, skills, projects, education, and contact with scroll animations, responsive layout, and optional remote images (Unsplash).

---

## Features

- **App Router** (`src/app`) with static generation for the home page.
- **Animated UI** via Framer Motion: hero intro, section reveals, experience timeline, skill chips, project card hovers, mobile nav.
- **Typography**: Syne (display) and DM Sans (body), loaded with `next/font`.
- **Responsive design** with a collapsible mobile navigation and full-width sections on small screens.
- **Contact actions**: mailto, LinkedIn, GitHub, and WhatsApp (`wa.me`, derived from the phone number in data).
- **Images**: `next/image` with local files from `public/` and remote images from `images.unsplash.com` (configured in `next.config.ts`).

---

## Tech stack

| Area        | Details                                      |
| ----------- | --------------------------------------------- |
| Framework   | Next.js 16 (App Router)                       |
| Runtime     | React 19                                      |
| Language    | TypeScript                                    |
| Styling     | Tailwind CSS v4 (`@import "tailwindcss"`)     |
| Animation   | Framer Motion                                 |
| Linting     | ESLint + `eslint-config-next`                 |

---

## Prerequisites

- **Node.js**: 20.19+ recommended (Next 16 / ESLint tooling may warn on older 20.x versions).
- **npm** (ships with Node) or another compatible package manager.

---

## Getting started

### Install dependencies

From the project root (`portfolio/`):

```bash
npm install
```

### Development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Edit files under `src/`; the page hot-reloads.

### Production build

```bash
npm run build
npm start
```

`build` creates an optimized production bundle. `start` serves it locally (default port 3000 unless configured otherwise).

### Lint

```bash
npm run lint
```

---

## Project structure

```text
portfolio/
├── public/                 # Static assets (served from site root)
│   └── image.png           # Example profile image (your file name may differ)
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout, fonts, metadata
│   │   ├── page.tsx      # Home — composes portfolio sections
│   │   └── globals.css   # Theme variables, Tailwind entry, base styles
│   ├── components/
│   │   └── portfolio/    # Section components (Hero, About, Contact, etc.)
│   └── data/
│       └── portfolio.ts  # All copy, links, roles, skills, projects
├── next.config.ts        # e.g. remote image patterns for Unsplash
├── postcss.config.mjs
├── package.json
└── tsconfig.json
```

**Source of truth for content** is `src/data/portfolio.ts`. Updating that file updates the visible site without touching JSX (except when adding new fields).

---

## Customization guide

### Profile, links, and copy

Edit `src/data/portfolio.ts`:

- `name`, `title`, `tagline`, `location`, `bio`
- `email`, `phone`, `linkedin`, `github`
- `experiences`, `skillGroups`, `education`, `projects`

The **WhatsApp** button builds `https://wa.me/<digits>` by stripping non-digit characters from `phone`. Keep an international format such as `+92 314 4336331`.

### Local images (`public/`)

Files in `public/` are available at the **root URL** (do **not** include `public` in the path).

| File on disk              | Use in `portfolio.ts` |
| ------------------------- | ----------------------- |
| `public/image.png`        | `"/image.png"`          |
| `public/photos/hero.jpg` | `"/photos/hero.jpg"`    |

For `profileImage` and similar fields, set a string starting with `/` that matches your filename.

### Remote images

`next.config.ts` allows Unsplash URLs. To add another host, extend `images.remotePatterns` per [Next.js Image documentation](https://nextjs.org/docs/app/api-reference/components/image#remotepatterns).

### Metadata (title, description, Open Graph)

Adjust `metadata` in `src/app/layout.tsx`. If you deploy to a real domain, consider setting `metadataBase` to your production URL so social previews resolve correctly.

### Styling

- Global tokens (background, accent, text): `src/app/globals.css` (`:root` CSS variables).
- Section-specific layout and Tailwind classes live beside each component in `src/components/portfolio/`.

---

## Deployment

### Vercel (recommended for Next.js)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Use default settings (framework: Next.js, build: `npm run build`, output: Next default).

Ensure any **environment-specific** URLs (for `metadataBase` or canonical links) match your production domain after the first deploy.

### Other hosts

Any platform that supports **Node** and a **Next.js** build (`next build`) + `next start`, or static export if you refactor for it, can host the app. This project is configured for the standard Next server output by default.

---

## Troubleshooting

### “Multiple lockfiles” / Turbopack root warning

If Node prints a warning about multiple `package-lock.json` files (for example under your user folder and inside `portfolio/`), Next may infer the wrong workspace root. Options:

- Run commands from **`portfolio/`** only, or
- Follow Next’s docs for **`turbopack.root`** in `next.config.ts` so the intended directory is explicit.

### Profile image returns 404

Confirm the file exists under `portfolio/public/` and the path in code is **`/filename.ext`** (leading slash, no `public/` segment).

### Remote images blocked

Check `next.config.ts` `remotePatterns`; the hostname and path pattern must match the image URLs you use.

---

## Scripts reference

| Command        | Purpose                      |
| -------------- | ---------------------------- |
| `npm run dev`  | Dev server with hot reload    |
| `npm run build`| Production build              |
| `npm start`    | Run production server locally |
| `npm run lint` | Run ESLint                    |

---

## License

Personal portfolio project — use and modify freely for your own site. Respect licenses of any third-party images (e.g. Unsplash) if you keep them.

---

## Author

**Anas Ahmad** — Senior Software Engineer  
Lahore, Pakistan  

Links and contact details are maintained in `src/data/portfolio.ts`.
