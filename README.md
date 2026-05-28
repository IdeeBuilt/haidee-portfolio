# Haidee Manabat — Portfolio

A modern, fast portfolio for a **Web Developer & Automation Specialist**, built
with Next.js (App Router), TypeScript, and Tailwind CSS. Dark, premium aesthetic
with cyan → indigo accents.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
```

This produces a static `out/` folder (the site uses `output: "export"`), so it
deploys to **Cloudflare Pages**, **Vercel**, **GitHub Pages**, or any static host.

## Deploy

- **Vercel:** push to GitHub, import the repo — it just works.
- **Cloudflare Pages:** Framework preset `Next.js (Static HTML Export)`,
  build command `npm run build`, output directory `out`.

## Editing content (no component changes needed)

| What | File |
| --- | --- |
| Projects | `src/data/projects.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Blog posts | `src/data/posts.ts` |
| Skills / tech stack | `src/data/skills.ts` |

### Add a blog post

Copy a post object in `src/data/posts.ts` and edit the fields. In `content`,
each string is a block:

- `"## Heading"` → subheading
- `"- item"` → bullet point
- anything else → paragraph

### Replace a testimonial

Edit `src/data/testimonials.ts`. Remove `placeholder: true` once it's a real
review (that removes the "Sample" tag). The section looks good with even one card.

## Colors

Defined in `tailwind.config.ts`:

| Token | Value | Use |
| --- | --- | --- |
| `background` | `#0F172A` | page background |
| `accent` | `#06B6D4` | cyan — buttons, links, highlights |
| `accent2` | `#818CF8` | indigo — gradients |
| `foreground` | `#F1F5F9` | text |
| `muted` | `#94A3B8` | secondary text |
| `card` | `#1E293B` | card surfaces |

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # fonts, metadata
│   ├── page.tsx            # home (assembles all sections)
│   ├── globals.css         # theme utilities
│   └── blog/[slug]/        # individual blog post pages
├── components/             # one file per section
└── data/                   # editable content
```
