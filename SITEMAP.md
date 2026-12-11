# Sitemap

Every page does three jobs in order: show the work, prove the trust, qualify the lead. Each page drives one action. All paths sit under the `/everwood-demo/` base.

Global on every page:
- Header: logo (to Home) · Work · Services · Process · About · Journal · **Start a project** (button). Flat, no dropdowns.
- Footer: "Based in Grand Valley, Ontario", phone, socials, service regions in one line, nav repeat, small "Demo site" note.
- Mobile: same flat nav in a full-screen menu; slim bottom bar with Call and Start a project.

---

## Home `/`
**Purpose:** prove in one scroll that Everwood does premium, hand-made work worth travelling for.
**Action:** Start a project.

1. Scroll-built hero: subfloor assembles into herringbone, resolves into a project photo. Headline "Floors and stairs, made by hand to outlast the house." CTA: Start a project. Secondary: See the work.
2. Proof strip: Based in Grand Valley · [Years in business] · [Projects completed] · [Google rating].
3. Featured projects: 3 draft project groupings in an asymmetric grid, each linking to its case study.
4. Services as image tiles: six tiles, one line each, linking to service pages.
5. Process teaser: the 5 steps in one row, link to Process.
6. One testimonial attached to its project: Sarah's stair remodel quote beside stair photography, linked to Staircases until the owner confirms which project is hers. Tyler Harrison's quote (trade partner) appears on About.
7. Where we work: four regions with their towns (see decision below).
8. About teaser: family line plus photo, link to About.
9. Journal teaser: 3 posts, no dates.
10. Closing CTA: what happens after you get in touch, in three short lines, then Start a project.

**Decision: "Where we work" lives on Home.** The audience most likely to hesitate on location is the out-of-area buyer (Muskoka, Port Carling, GTA West). They decide on Home, often without opening About. Placing regions just before the closing CTA answers "do they come to me?" at the moment of commitment. About links to it, and the footer repeats "Based in Grand Valley".

## Work `/work/`
**Purpose:** the portfolio, shown as projects rather than loose photos.
**Action:** open a case study.

1. Intro: one line, page title.
2. Filter bar by service (All · Patterned floors · Stairs · Reclaimed · Flush vents · Custom finishes). Buttons, keyboard accessible, no dropdown.
3. Project grid: cover image, title, location placeholder, service tags.
4. Closing CTA.

## Case study `/work/[project]/`
**Purpose:** one project told as proof.
**Action:** Start a project (pre-tagged with this service).

1. Hero image with title and service tags. "Draft grouping: confirm with owner" label while unconfirmed.
2. Before/after drag slider (placeholder "before" where none exists).
3. Facts panel: location, species, pattern, area, timeline (placeholders where unknown).
4. Story in 3 short paragraphs.
5. Remaining photos, asymmetric grid.
6. Testimonial (only if a real one maps to this project).
7. Related service link.
8. CTA.

## Services `/services/`
**Purpose:** the missing overview of all six services.
**Action:** open a service.

1. Intro line.
2. Six image tiles, one line each: Patterned flooring · Staircases and recaps · Reclaimed hardwood · Flush mount vents · Custom finishes · Installation (links to Process).
3. Link to Process: "How every job runs".
4. CTA.

Note: the brief says Process replaces "Professional Installation" as a service. The six current service pages map to five service pages plus Process. The sixth tile slot is "How we work" linking to Process, so the grid stays at six. Logged in OPEN_QUESTIONS for review.

## Service page `/services/[service]/`
**Purpose:** sell the outcome of one service.
**Action:** Start a project (pre-selected service).

1. Hero image with service name and one-line promise.
2. 3 to 4 outcome bullets.
3. Related projects (from Work collection).
4. Short FAQ for that service (native details/summary). Allocation of the 9 existing FAQs:
   - Patterned flooring: social media pattern (07), DIY install (02)
   - Reclaimed hardwood: environmentally friendly (03), humidity (05)
   - Custom finishes: sanding mess (01), cleaning (06)
   - Staircases and recaps: none on the old site; placeholder questions for the owner
   - Flush mount vents: none; placeholder questions for the owner
   - Start a project: travel (09), commercial spaces (08), basements (04)
5. Journal link for the long read.
6. CTA.

## Process `/process/`
**Purpose:** remove uncertainty about what working with Everwood is like.
**Action:** Start a project.

1. Intro.
2. Sticky scroll, five steps with changing photos: First visit · Design and samples · Preparation · Installation · Finishing and care.
3. General FAQ subset.
4. CTA.

## About `/about/`
**Purpose:** the family behind the work, as trust.
**Action:** Start a project.

1. Intro: family story in two lines (Garnet Gaudet and his father-in-law Neil).
2. Growth rings: tree cross-section, rings as milestones (placeholders for unknown dates), photo and caption per ring.
3. Values or how they work, three short points.
4. Link to Where we work (Home) and Process.
5. CTA.

## Journal `/journal/`
**Purpose:** hold the educational content, prove expertise, feed Instagram.
**Action:** read a post, then visit its service.

1. Intro line.
2. Post list: large editorial cards. Designed to look intentional with 3 to 4 posts (one feature plus a row).

Seed posts, each rewritten from existing service text:
- "Herringbone, chevron or Versailles: how to choose" (from Patterned Flooring) → Patterned flooring, Project B
- "Why reclaimed wood behaves differently" (from Reclaimed Hardwood) → Reclaimed hardwood, Project A
- "Oil stain or penetrating oil: choosing a finish" (from Custom Finishes) → Custom finishes, Project C
- "Recap or rebuild: what your stairs need" (from Staircases and Recaps) → Staircases, Project D

## Journal post `/journal/[post]/`
1. Title, read time, hero image.
2. Body in short sections, each sized to clip into an Instagram carousel slide.
3. Related service and related project.
4. CTA.

## Start a project `/start/`
**Purpose:** qualify the lead and set expectations.
**Action:** submit.

1. Intro: what happens next, in three steps.
2. Multi-step form: project type · location · timeline · budget range · optional photos · contact details. Accepts a pre-filled pattern from Pattern Studio and a pre-selected service from query params.
3. FAQ answers.
4. Confirmation screen: thank you, next steps, response time placeholder.

## Pattern Studio
Lives as a section on the Custom patterned flooring service page and is linked from Home. Decision to confirm at Checkpoint 4.

## Not built
- Standalone FAQ page (answers move to Start a project and service pages).
- Standalone Testimonials and Gallery pages (absorbed into Work and case studies).
