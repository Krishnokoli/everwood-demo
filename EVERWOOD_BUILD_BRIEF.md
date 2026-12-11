# Everwood Custom Contracting: Demo Website Build Brief

You are building a redesign demo of https://everwoodcustomcontracting.com, end to end. I am the UX designer. My only role is design review at the checkpoints below. You handle everything else: content gathering, setup, code, git, GitHub repo, and GitHub Pages deployment. Work autonomously between checkpoints. At each checkpoint, stop, run the dev server, summarize what changed in a few lines, and wait for my feedback.

---

## 1. Context

Everwood Custom Contracting is a small, family-run, high-end woodwork contractor based in Grand Valley, Ontario. They do custom patterned flooring, staircases and recaps, reclaimed hardwood, flush mount vents, custom finishes, and installation. Their work is excellent, but they rely only on word of mouth. Their current site reads like a textbook and hides its best proof.

**Goal of the new site:** turn the website into a sales tool that wins high-end clients outside their referral network, supports higher rates, and brings in more work.

**Primary audience:** affluent homeowners (often millennial) who are new to the area and have no referral; Muskoka and Port Carling cottage owners; design-savvy renovators referred by interior designers or architects.

**Three jobs for every page, in this order:**
1. Show the work (projects lead).
2. Prove the trust (real projects, named testimonials, visible process).
3. Qualify the lead (one clear "Start a project" path).

## 2. Problems with the current site (fix every one)

1. Gallery and Testimonials are hidden in a small dropdown next to About.
2. Navigation is inconsistent: About uses a dropdown arrow, Services opens on hover, clicking Services opens only "Professional Installation".
3. There is no page listing all six services.
4. Service pages, About and FAQ are walls of educational text that read like a school slide deck.
5. Testimonials are first names in a small carousel low on the homepage, with no project attached.
6. Nothing signals premium craft; the hero talks only about patterned flooring.
7. "Contact us" is repeated several times with no explanation of what happens next.
8. The service area appears only on the Contact page as "located in Grand Valley Ontario but have worked in many other areas", followed by a list: Orangeville, Fergus, Erin, Guelph, Brampton, Muskoka, Parry Sound, Port Carling. There is no email, address, hours or map.
9. Body copy once misnames the company "Everwood Custom Consulting".

## 3. Content gathering (do this first)

- Crawl every page of https://everwoodcustomcontracting.com (Home, About, Gallery, Testimonials, all six service pages, FAQ, Contact).
- Download all project and site photos into `public/images/` with descriptive file names.
- Save the existing text as Markdown in `content/` (one file per page, service, testimonial and FAQ item), keeping the source URL at the top of each file.
- **Never invent facts.** No invented testimonials, clients, numbers, years, awards, reviews or project details. Use the real testimonials (Sarah, Tyler, Melissa and Chris) as written. Where a design needs a fact we don't have (years in business, project count, neighbourhood, square footage, Google rating, starting price), use a clearly visible placeholder like `[Years in business: confirm with owner]` and list every placeholder in `OPEN_QUESTIONS.md`.
- Group the gallery photos into 3 or 4 plausible "projects" by visual similarity, and label each grouping as a draft for owner confirmation.
- Rewrite copy to be short, confident and specific. Keep the family-business warmth. No superlatives, no em dashes anywhere in the copy.

## 4. Information architecture

Flat navigation, no dropdowns: **Work · Services · Process · About · Journal**, plus one persistent **Start a project** button. Phone and socials go in the footer and a slim mobile bar.

- **Home:** scroll-built hero, proof strip (based in Grand Valley, years, projects, rating), featured projects, services as image tiles, process teaser, one testimonial attached to its project, About teaser, Journal teaser, closing CTA.
- **Work:** grid of project case studies, filterable by service.
- **Case study template:** hero image, before/after drag slider (use placeholders if no "before" photo exists), facts panel (location, species, pattern, area, timeline), story in 3 short paragraphs, testimonial, related service, CTA.
- **Services overview:** six image tiles, one line each.
- **Service page template:** hero, 3 to 4 outcome bullets, related projects, short FAQ for that service, CTA. The long educational text moves to the Journal.
- **Process:** 4 to 5 steps (first visit, design and samples, preparation, installation, finishing and care) as a sticky scroll with changing photos. This replaces "Professional Installation" as a service.
- **About:** the family story as an interactive "growth rings" piece (see 5.3).
- **Where we work:** a section (on Home or About, your call, explain why) grouping towns by region: Home base (Grand Valley, Orangeville), Wellington and Guelph (Fergus, Erin, Guelph), GTA West (Brampton), Muskoka and cottage country (Muskoka, Port Carling, Parry Sound). "Based in Grand Valley" also appears in the footer.
- **Journal:** blog seeded with 3 to 4 posts rewritten from the current service page text (for example "Herringbone vs chevron: how to choose", "Why reclaimed wood behaves differently"). Each post links to a related service and project. Don't show post dates in homepage teasers. Design it so it looks intentional with only a few posts, and so posts can be clipped into Instagram carousels later.
- **Start a project:** multi-step form (project type, location, timeline, budget range, optional photos, contact details), then a confirmation screen explaining next steps. FAQ answers live here and on service pages; there is no standalone FAQ page.

## 5. Signature moments (go bold here)

The concept: **the website is a piece of Everwood's work.** Measured, tactile, finished. Motion must show craft, stay smooth, and never hide the next step.

1. **Scroll-built hero.** On scroll, a bare subfloor assembles board by board into a herringbone pattern, then resolves into a full-bleed project photo with the headline. Test line: "Floors and stairs, made by hand to outlast the house."
2. **Pattern Studio.** An interactive previewer: herringbone, chevron, Versailles, basket weave, across about 3 wood tones and finishes. "Save this pattern" pre-fills the Start a project form.
3. **Growth-ring About story.** A tree cross-section where each ring is a milestone; scrolling moves outward, revealing photos and short captions. Milestones without known dates use placeholders.
4. **Before/after slider** on every case study.
5. **Material close-ups:** macro grain textures used for section backgrounds and hover states.

Every animation must respect `prefers-reduced-motion` and fall back to a still image.

## 6. Visual language

- Colour: warm off-white `#F5F1EA`, walnut `#2B1E16` for text and dark sections, one aged-brass accent `#A8834A`. Photography carries the rest.
- Type: an editorial serif for headlines (for example Fraunces or Cormorant), a clean sans for body and UI (for example Inter or Manrope), via Google Fonts or self-hosted.
- Layout: magazine-like, generous whitespace, asymmetric image grids, large photography.
- Motion: slow and eased, like a hand plane.
- Banned: dropdown nav, pop-ups, sale banners, chatbots, stock photos, carousels for testimonials, em dashes in copy.

## 7. Tech and deployment

- Astro, Tailwind CSS, GSAP with ScrollTrigger, Astro content collections for Work, Services and Journal.
- Fully static. The form cannot send anything on GitHub Pages: make it submit to the confirmation screen only, and leave a clearly marked hook for a form service later.
- Deploy with GitHub Pages under my connected GitHub account:
  - Create a public repo named `everwood-demo` with the GitHub CLI and push to `main`.
  - In `astro.config.mjs` set `site` to `https://<my-github-username>.github.io` and `base` to `/everwood-demo`. Detect my username from the GitHub CLI.
  - Add `.github/workflows/deploy.yml` using Astro's official GitHub Pages workflow (`actions/checkout`, `withastro/action`, `actions/deploy-pages`) and commit the lockfile.
  - Set Pages source to GitHub Actions (via `gh api` if possible; otherwise tell me the one click to make).
- **All internal links and asset paths must use `import.meta.env.BASE_URL`.** Hard-coded root paths will break on Pages.
- Add `<meta name="robots" content="noindex">` to every page. This is a demo and must not compete with the real site in search.
- No AI-tool credits, watermarks or generator meta tags anywhere in the site.
- Quality bar: WCAG 2.2 AA, semantic HTML, keyboard-accessible slider and Pattern Studio, Lighthouse mobile 90+ on performance and accessibility, responsive from 360px up. Optimize images with Astro's image tools.

## 8. Your first actions

1. Create `CLAUDE.md` in the project root, condensing sections 1, 5, 6 and 7 into standing rules for every future session.
2. Create `SITEMAP.md`: each page's purpose, sections in order, and the one action it drives.
3. Create `OPEN_QUESTIONS.md` and keep it updated.
4. Commit after each completed step with a clear message.

## 9. Checkpoints (stop and wait for my design review at each)

1. **Plan.** After crawling the site: content inventory, proposed project groupings, sitemap, and the design tokens. No site code yet.
2. **Foundation.** Layout shell, nav, footer, type and colour system, plus the homepage with real content and no animation. Deployed to GitHub Pages so I can review the live link.
3. **All pages, static.** Work, case study, Services, service template, Process, About (static version), Journal, Start a project.
4. **Signature moments.** Scroll-built hero, Pattern Studio, growth rings, before/after, textures.
5. **Polish.** Accessibility and Lighthouse report, mobile pass, the final list of open questions for the owner, and the live URL.

At every checkpoint, give me the local URL and the live GitHub Pages URL, the 3 to 5 decisions you made that I should check, and anything you were unsure about.
