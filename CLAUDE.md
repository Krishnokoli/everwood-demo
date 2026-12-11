# Everwood Demo: Standing Rules

Read this before every session. Full brief: `EVERWOOD_BUILD_BRIEF.md`. Page plan: `SITEMAP.md`. Unknown facts: `OPEN_QUESTIONS.md`.

## Who and why

- Client: Everwood Custom Contracting, a small family-run, high-end woodwork contractor in Grand Valley, Ontario. Custom patterned flooring, staircases and recaps, reclaimed hardwood, flush mount vents, custom finishes, installation.
- Real site: https://everwoodcustomcontracting.com. This is a redesign demo.
- Goal: a sales tool that wins high-end clients outside the referral network, supports higher rates, brings in more work.
- Audience: affluent (often millennial) homeowners new to the area with no referral; Muskoka and Port Carling cottage owners; design-savvy renovators referred by interior designers or architects.
- Every page does three jobs, in order: 1. show the work, 2. prove the trust, 3. qualify the lead (one "Start a project" path).
- Role split: the user is the UX designer and reviews at checkpoints only. Work autonomously between checkpoints; at each checkpoint stop, run the dev server, summarize, give local and live URLs, 3 to 5 decisions to check, and open doubts.

## Content rules

- Never invent facts: no made-up testimonials, clients, numbers, years, awards, reviews, project details. Use visible placeholders like `[Years in business: confirm with owner]` and log every one in `OPEN_QUESTIONS.md`.
- Testimonials (Sarah, Tyler, Melissa, Chris) are used as written.
- Project groupings of gallery photos are drafts for owner confirmation and must be labelled as such.
- Copy: short, confident, specific, warm. No superlatives. No em dashes anywhere in copy.
- Company name is "Everwood Custom Contracting" (never "Consulting").

## Signature moments

Concept: the website is a piece of Everwood's work. Measured, tactile, finished. Motion shows craft, stays smooth, never hides the next step.

1. Scroll-built hero: bare subfloor assembles board by board into herringbone, then resolves into a full-bleed project photo with headline ("Floors and stairs, made by hand to outlast the house.").
2. Pattern Studio: herringbone, chevron, Versailles, basket weave across about 3 wood tones and finishes. "Save this pattern" pre-fills the Start a project form.
3. Growth-ring About story: tree cross-section, each ring a milestone, scroll moves outward revealing photos and captions. Unknown dates are placeholders.
4. Before/after drag slider on every case study (placeholder when no "before" photo).
5. Material close-ups: macro grain textures for section backgrounds and hover states.

Every animation respects `prefers-reduced-motion` and falls back to a still image.

## Visual language

- Colour: off-white `#F5F1EA`, walnut `#2B1E16` (text, dark sections), one aged-brass accent `#A8834A`. Photography carries the rest.
- Type: editorial serif for headlines (Fraunces), clean sans for body and UI (Manrope).
- Layout: magazine-like, generous whitespace, asymmetric image grids, large photography.
- Motion: slow and eased, like a hand plane.
- Banned: dropdown nav, pop-ups, sale banners, chatbots, stock photos, testimonial carousels, em dashes in copy.
- Nav is flat: Work · Services · Process · About · Journal + persistent "Start a project" button. Phone and socials in footer and a slim mobile bar.

## Tech and deployment

- Astro, Tailwind CSS, GSAP + ScrollTrigger, Astro content collections for Work, Services, Journal.
- Fully static. The form submits to the confirmation screen only, with a clearly marked hook for a future form service.
- GitHub Pages: public repo `everwood-demo` on `main`; `astro.config.mjs` uses `site: https://<github-username>.github.io` and `base: /everwood-demo`; `.github/workflows/deploy.yml` uses Astro's official workflow (`actions/checkout`, `withastro/action`, `actions/deploy-pages`); lockfile committed; Pages source = GitHub Actions.
- All internal links and asset paths use `import.meta.env.BASE_URL`. Never hard-code root paths.
- `<meta name="robots" content="noindex">` on every page.
- No AI-tool credits, watermarks or generator meta tags anywhere.
- Quality bar: WCAG 2.2 AA, semantic HTML, keyboard-accessible slider and Pattern Studio, Lighthouse mobile 90+ (performance, accessibility), responsive from 360px, images optimized with Astro's image tools.
- Commit after each completed step with a clear message.

## Project map

- Photos: `src/assets/images/` (moved from `public/images/` so Astro can optimize them). Look up by file name with `img()` from `src/lib/images.ts`.
- Internal links: `url()` from `src/lib/url.ts`. Site facts, nav and regions: `src/lib/site.ts`.
- Collections: `src/content/{work,services,journal}` (schema in `src/content.config.ts`). Raw crawl of the old site stays in `content/` as source material.
- Placeholders: `<Placeholder text="[...]" />`, and log each in `OPEN_QUESTIONS.md`.
- Dev: `npm run dev` then http://localhost:4321/everwood-demo/ (Astro 7 runs it in the background; stop with `npx astro dev stop`).
- GitHub CLI lives at `~/.local/bin/gh` (not on PATH).
