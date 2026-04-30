@AGENTS.md

# Portfolio Website — Code Specification

## Stack (locked — do not change versions or swap libraries)

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Component primitives | Shadcn v4 / `@base-ui/react` (NOT Radix) |
| Icons | Lucide React v1.9 — `Github` and `Linkedin` are NOT exported; use `GitFork`, `ExternalLink`, `Globe`, `Mail`, `Twitter`, `Rss` etc. |
| Fonts | `next/font/google` — Geist Sans (`--font-geist-sans`), Geist Mono (`--font-geist-mono`) |
| Animation | `tw-animate-css` utility classes only — no Framer Motion |

## Architecture

### Single-page layout

`src/app/page.tsx` is the only route. All visible sections are rendered on this page and linked via in-page `href="#section-id"` anchors. Do not create additional route segments (`/about`, `/projects`, etc.).

### Sections (in DOM order)

```
#hero          — name, title, tagline, CTA buttons, social links
#about         — short bio, skills/tech badges
#projects      — project cards grid
#contact       — email + social repeat, optional contact note
```

The sticky `<Header>` nav links scroll to each section anchor. The `<Footer>` holds copyright only.

### File layout

```
src/
  app/
    layout.tsx          — RootLayout: metadata, fonts, Header/Footer shell
    page.tsx            — assembles all sections in order
    globals.css         — Tailwind v4 imports + CSS custom properties (do not add component styles here)
    sitemap.ts          — generates /sitemap.xml at build time
    robots.ts           — generates /robots.txt at build time
  components/
    layout/
      header.tsx        — sticky nav with anchor links + theme toggle
      footer.tsx        — copyright line
    sections/
      hero.tsx
      about.tsx
      projects.tsx
      contact.tsx
    shared/
      icon.tsx          — thin wrapper around LucideIcon (already exists)
      project-card.tsx  — card for a single project
      social-link.tsx   — accessible external link with icon
      skill-badge.tsx   — small pill showing a technology name
      section-heading.tsx — reusable <h2> + subtext pattern
  config/
    site.ts             — single source of truth for all personal data
  types/
    index.ts            — shared TypeScript interfaces
  lib/
    utils.ts            — cn() helper (already exists)
```

### Data model — `src/config/site.ts`

Everything personal lives here. Components import from `@/config/site`, never hardcode strings.

```ts
export const siteConfig = {
  name: string,           // display name, used in <title>
  title: string,          // professional title shown in hero
  tagline: string,        // one-line value proposition
  description: string,    // meta description (≤160 chars)
  url: string,            // canonical origin, e.g. "https://example.com"
  author: string,         // full legal name
  avatar: string,         // path under /public, e.g. "/avatar.jpg"
  email: string,
  location: string,       // "City, Country"
  openToWork: boolean,

  links: {
    github: string,
    linkedin: string,
    twitter?: string,
    cv?: string,          // direct PDF link for QR/download CTA
  },

  skills: string[],       // e.g. ["TypeScript", "React", "Next.js", …]

  projects: Project[],    // see types/index.ts
} as const
```

### Types — `src/types/index.ts`

```ts
export interface Project {
  slug: string            // kebab-case, unique
  title: string
  description: string     // 1–2 sentences
  tags: string[]          // tech used
  liveUrl?: string
  repoUrl?: string
  image?: string          // path under /public
  featured?: boolean      // shown first / larger card
}
```

---

## Component rules

### General

- Every component is a named export (no default exports from component files).
- Props interfaces are co-located at the top of the file, not in `types/index.ts`.
- No `any`. No type assertions (`as Foo`) unless interfacing with a third-party API that requires it.
- Do not add `React.FC` — use plain function signatures with explicit return types only when TS cannot infer.

### Button (`@/components/ui/button`)

`@base-ui/react/button` is the primitive — it does NOT accept an `asChild` prop.

- For navigation: wrap children in `<Link>` or `<a>` **inside** the button.
- `href` passed directly to `<Button>` will be ignored by the primitive.

```tsx
// correct
<Button variant="outline">
  <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
    <Icon icon={ExternalLink} /> Live Demo
  </a>
</Button>

// wrong — asChild does not exist
<Button asChild><Link href="/">…</Link></Button>
```

### Icon (`@/components/shared/icon`)

Always use `<Icon icon={SomeLucideIcon} />` instead of rendering Lucide components directly. Pass `className` for size overrides (`size-5`, `size-6`).

### Section structure

Each section component must:
1. Render a `<section>` element with `id="section-name"` and `aria-labelledby`.
2. Use `<SectionHeading>` for the `<h2>` so heading styles stay consistent.
3. Apply `scroll-mt-20` (accounts for sticky header height) via `className` on the `<section>`.

```tsx
<section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 py-20">
  <div className="container mx-auto px-4">
    <SectionHeading id="projects-heading">Projects</SectionHeading>
    …
  </div>
</section>
```

---

## SEO requirements

### Metadata (`src/app/layout.tsx`)

```ts
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [...],          // derived from siteConfig.skills + role terms
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/og-image.png"],
    creator: siteConfig.links.twitter ?? undefined,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: siteConfig.url },
}
```

### Sitemap (`src/app/sitemap.ts`)

```ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }]
}
```

### Robots (`src/app/robots.ts`)

```ts
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.url}/sitemap.xml` }
}
```

### Structured data

Inject a `<script type="application/ld+json">` in `layout.tsx` `<head>` with a `Person` schema:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "...",
  "url": "...",
  "sameAs": ["github url", "linkedin url"],
  "jobTitle": "...",
  "email": "...",
  "knowsAbout": ["TypeScript", "React", …]
}
```

### Semantic HTML

- One `<h1>` per page (in `#hero`).
- Sections use `<h2>` via `<SectionHeading>`.
- Project cards use `<h3>`.
- All `<img>` elements must have meaningful `alt` text. Avatar alt = full name. Project image alt = project title.
- Use `<nav aria-label="…">` for both the header nav and any in-page nav.
- Social links: `aria-label="View [Name] on [Platform]"`, `rel="noopener noreferrer"`, `target="_blank"`.

---

## Performance requirements

### Images

- Use `next/image` (`<Image>`) for all bitmap assets (avatar, project screenshots).
- Set explicit `width` and `height` to prevent CLS.
- Avatar: `priority` prop (LCP candidate).
- Project images: lazy-loaded (default).
- Format: WebP or AVIF only in `/public`.

### Fonts

- Already loaded via `next/font` with `display: swap` — do not add `@font-face` in CSS.
- Do not load any additional Google Fonts.

### Bundle

- No client-side state management library. All data is static — no `useState` needed for content.
- Mark components `"use client"` only if they genuinely need browser APIs (e.g. theme toggle, mobile menu open/close).
- All section components are Server Components by default.

### CSS

- No CSS Modules, no styled-components. Tailwind utility classes only.
- Do not put component-specific styles in `globals.css`. That file is for Tailwind imports and CSS custom properties only.
- Extend design tokens via `@theme` in `globals.css` if new custom properties are needed — do not hardcode hex/rgb values in classnames.

### Core Web Vitals targets

| Metric | Target |
|---|---|
| LCP | < 2.5 s |
| CLS | < 0.1 |
| INP | < 200 ms |

---

## Security requirements

- All external links: `target="_blank" rel="noopener noreferrer"`.
- No `dangerouslySetInnerHTML` anywhere.
- No inline `<script>` except the structured data JSON-LD block (which contains only static config data, never user input).
- No environment variables exposed to the client (`NEXT_PUBLIC_` prefix) unless the value is genuinely non-sensitive.
- Content-Security-Policy and other security headers are configured in `next.config.ts` via `headers()`. Required headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- CV/resume PDF: served from `/public` with a direct link — do not proxy through an API route.

---

## Accessibility requirements

- Color contrast ratio ≥ 4.5:1 for normal text, ≥ 3:1 for large text (WCAG 2.1 AA).
- All interactive elements reachable by keyboard; visible focus ring present (provided by Tailwind `focus-visible:` utilities already in `button.tsx`).
- Mobile menu (if added): trap focus while open, close on Escape key, restore focus on close.
- Theme toggle: `aria-label` reflects current state ("Switch to dark mode" / "Switch to light mode").
- Reduced motion: wrap any CSS animation in `@media (prefers-reduced-motion: no-preference)`.

---

## Responsiveness

- Mobile-first. Base styles target ≤ 640 px. Use `sm:`, `md:`, `lg:`, `xl:` breakpoints to progressively enhance.
- Grid columns: 1 col on mobile → 2 on `md:` → 3 on `lg:` for project cards.
- Hero text: `text-4xl` → `sm:text-5xl` → `lg:text-6xl`.
- Container: `container mx-auto px-4` with `max-w-5xl` on most sections, `max-w-4xl` on contact.
- Sticky header: `h-16`. All sections apply `scroll-mt-20` so anchor links clear the header.

---

## Theme

- Light/dark mode supported via the `.dark` class on `<html>` (CSS custom properties already defined in `globals.css`).
- Theme preference persisted in `localStorage` under the key `"theme"`.
- Default: system preference (`prefers-color-scheme`).
- Theme toggle component: `"use client"`, reads `document.documentElement.classList`, no external library.
- Do not use `next-themes` or any third-party theme package.

---

## Do-not patterns

| Pattern | Reason |
|---|---|
| `<Button asChild>` | `@base-ui/react/button` does not support it |
| `import { Github } from "lucide-react"` | Not exported in v1.9 — use `GitFork` |
| `import { Linkedin } from "lucide-react"` | Not exported in v1.9 — use `ExternalLink` |
| Multi-page routing for portfolio sections | Single-page layout requirement |
| Hardcoded personal data in components | Always import from `@/config/site` |
| `useState` / `useEffect` in section components | Server Components — no client state for static content |
| CSS in `globals.css` beyond tokens and imports | Component styles go in component files as Tailwind classes |
| `any` type | Use `unknown` + type guards or proper interfaces |
| Missing `alt` on `<img>` / `<Image>` | Required for accessibility and SEO |
| `rel="noopener"` without `noreferrer` on `target="_blank"` | Both required for security |
