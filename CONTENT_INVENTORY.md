# Content inventory

Crawled 2026-12-11 from https://everwoodcustomcontracting.com (12 pages plus 25 empty `/photo/` and 3 empty `/photo-tags/` CMS stubs listed in its sitemap.xml). Raw text lives in `content/`, images in `src/assets/images/`. Contact sheets for review: `docs/review/`.

## 1. Pages crawled

| Source page | Saved as | Words | Notes |
|---|---|---|---|
| `/` Home | `content/pages/home.md` | 315 | Hero is about patterned flooring only. Contains the "Everwood Custom Consulting" typo. |
| `/about/` | `content/pages/about.md` | 359 | Founder story. Best trust content on the site. |
| `/gallery/` | `content/pages/gallery.md` | 91 | 25 photos, no captions (alt text "Image 1" to "Image 25"). |
| `/testimonials/` | `content/pages/testimonials.md` | 273 | 3 testimonials, cartoon avatar illustrations. |
| `/faq/` | `content/pages/faq.md` + `content/faq/01..09` | 484 | 9 Q&As. |
| `/contact/` | `content/pages/contact.md` | 96 | Phone, service-area towns, form. No email, address, hours or map. |
| `/services/` | `content/services/professional-installation.md` | 240 | The "Services" URL is actually Professional Installation (4-step process). |
| `/patterned-flooring/` | `content/services/patterned-flooring.md` | 517 | 7 patterns explained. Richest Journal source. |
| `/staircases-and-recaps/` | `content/services/staircases-and-recaps.md` | 190 | Carpeted, existing hardwood, new build. |
| `/reclaimed-flooring/` | `content/services/reclaimed-hardwood.md` | 218 | Sourcing, barn board, grading. |
| `/flushmount-vents/` | `content/services/flush-mount-vents.md` | 92 | Short. |
| `/custom-finishes/` | `content/services/custom-finishes.md` | 418 | Sand, stain, finish. Dust honesty. |
| Header and footer | `content/pages/site-global.md` | | Phone, socials, credits. |

## 2. Facts we can use (all sourced)

| Fact | Source |
|---|---|
| Owner and chief contractor: **Garnet Gaudet** | About |
| Co-founder: Garnet's father-in-law **Neil**, "over 30 years of woodworking experience" | About |
| Garnet grew up on a working farm; worked in wood shops over summers | About |
| Apprenticeship in Fine Woodworking in high school; **Red Seal in finish carpentry** | About |
| Several years in high-end custom cabinetry and furniture making | About |
| Several years installing hardwood with local flooring companies | About |
| Based in Grand Valley, Ontario (FAQ also says "Orangeville and Dufferin county") | Contact, FAQ |
| Towns worked in: Orangeville, Fergus, Erin, Guelph, Brampton, Muskoka, Parry Sound, Port Carling | Contact |
| Phone 519-216-1578; Instagram @everwoodcc; Facebook /everwoodcustomcontracting | All pages |
| Spaces worked in: homes, restaurants, shopping areas, offices, cottages, boathouses, sunrooms, waiting rooms, libraries | FAQ |
| Laser-measures homes at the design meeting | Professional Installation |
| Builds and finishes new stairs in their own local shop, then installs | Staircases |
| Builds flush mount vents locally, to spec | Flush Mount Vents |
| Partnered with a mill for reclaimed stock; most reclaimed wood is from Ontario, some from the US | Reclaimed |
| Uses large stain samples on the client's own floor | Custom Finishes |
| Always applies three coats of finish; offers water-based and oil, low-VOC options | Custom Finishes, FAQ |
| Chevron is their most requested patterned floor | Patterned Flooring |
| Patterns offered: herringbone, chevron (French herringbone), end grain, random width, tile and wood, basketweave or Versailles, borders, inlays, fireplace framing | Patterned Flooring |
| Photography credit: Stay Sun Films | Footer |

### Contradictions to resolve (logged in OPEN_QUESTIONS.md)

- Experience: About says Garnet has "over 10 years" installing hardwood and "over 20 years of woodworking experience" at founding. Reclaimed says "laying down reclaimed flooring for over 15 years". FAQ says "over 15 years of hardwood installation". We will not show a years figure until the owner confirms one.
- Home base: "Grand Valley" (Contact) vs "Orangeville and Dufferin county" (FAQ). Grand Valley is in Dufferin County, so we use "Grand Valley, Dufferin County".

## 3. Testimonials (used as written)

| File | Name as published | Project mentioned | Can attach to a project? |
|---|---|---|---|
| `content/testimonials/sarah.md` | Sarah, Homeowner | "a complicated stair remodel", custom built home | Stair work, but which photos are hers is unknown. Linked to Staircases until confirmed. |
| `content/testimonials/tyler-harrison.md` | Tyler Harrison, Owner, Harrison + Company | "several of our projects" (trade partner) | No single project. Best used on Home or About as trade proof. |
| `content/testimonials/melissa-and-chris.md` | Melissa and Chris, Homeowners | "new floors" | Unknown project. |

The home page also shows shortened excerpts of each; those are stored in each file's front matter. The cartoon avatar images were not kept: they are generic illustrations and would read as stock.

Homepage pairing for Checkpoint 2: **Sarah's quote with the stair photography**, labelled "Staircase remodel" with no location, until the owner confirms which project is hers.

## 4. Images (49 saved, `src/assets/images/`)

Originals up to 6000px and 8 MB. Saved at max 2560px, JPEG quality 85, orientation corrected. Astro's image pipeline will make responsive sizes at build time.

Excluded: 3 testimonial avatar illustrations, favicon, social icons, UI icons.

Near-duplicates (same photo, different crop or size): the two live-edge dining files; `custom-finish-stain-sample-boards` and its square crop; `walnut-steps-flush-vent`, `walnut-steps-flush-vent-bright` and `walnut-floating-steps-flush-vent` (same steps, three takes); `open-stair-glass-rail` and its square crop; `walnut-block-steps-banner` is a crop of `walnut-and-maple-block-steps`; `reclaimed-herringbone-flush-vent` and `reclaimed-herringbone-floor-portrait` show the same floor; `border-inlay-detail` and `border-inlay-floor-with-vent` show the same floor.

People photos: `everwood-team-portrait.jpg`, `everwood-team-banner.jpg` (three men in front of a brick wall), `team-installing-floor-square.jpg`, `team-cutting-boards-attic.jpg`. Names of the people pictured are not on the site.

No "before" photos exist anywhere on the site.

Low resolution (640px or less, usable only small): the six original "burleigh" files, `versailles-pattern-dark-floor` (360px), `end-grain-block-floor`, `hex-tile-into-reclaimed-wood`, `border-inlay-detail`, all `-square` files, the header logo (256px GIF).

## 5. Proposed project groupings (DRAFT, owner to confirm)

Grouped by visual similarity only: same floor species and tone, same architecture, same furniture. Every grouping is a draft and will carry a visible "Draft grouping" label on the site until the owner confirms it. Names are working titles describing the photos, not client or place names.

### A. The Forest House · confidence high
Wide-plank light floors with natural knots, floor-to-ceiling windows onto mature forest, white walls, black fireplace wall.
Six of the source files were named `burleigh-1` to `-7` by the original site, so they are one shoot. Two more (`living-room-cat`, `kitchen-island`) match the floor, windows and black sofa.
Photos (8): forest-house-living-room-fireplace (cover), -living-room-wide-plank, -living-room-cat, -kitchen-island, -bedroom, -reading-corner, -upper-hall-cable-rail, -bedroom-sliding-doors.
Services: Reclaimed or wide-plank flooring (species to confirm), Custom finishes.
Weakness: five of eight photos are 640px. Ask for originals.

### B. Walnut Steps · confidence medium
Light, wide, low-knot floor with chunky walnut block steps and flush vents set into the floor, modern white interior.
Photos (6 + crops): walnut-floating-steps-flush-vent (cover), walnut-steps-flush-vent, walnut-steps-flush-vent-bright, walnut-and-maple-block-steps, walnut-steps-entry-light-floor, light-floor-hallway-white-millwork, flush-vent-closeup-light-floor.
Services: Staircases and recaps, Flush mount vents, Custom finishes.
Uncertain: the hallway and the vent close-up match the floor tone but show no steps.

### C. Wide Pine Farmhouse · confidence medium
Honey-toned wide pine boards in an older, lived-in home with a fieldstone fireplace.
Photos (2): wide-pine-living-room-stone-fireplace (cover), wide-pine-bedroom.
Services: Custom finishes (refinish), possibly Reclaimed.
Weakness: only two photos. Could merge into a "Reclaimed" collection if the owner prefers.

### D. Dark Staircase · confidence low
Dark-stained treads, white balusters and dark rails, with a dark-stained main floor.
Photos (3): dark-staircase-switchback-overhead (cover), dark-stair-treads-white-balusters, dark-stained-floor-dining-room.
Services: Staircases and recaps, Custom finishes.
Uncertain: the two staircases have different baluster styles and may be two homes. This is the best candidate for Sarah's "complicated stair remodel", which is a guess and is not shown as fact.

### Unassigned (used as service and pattern imagery)
reclaimed-floor-live-edge-dining-overhead, reclaimed-star-pattern-floor-overhead, border-inlay-floor-with-vent, mountain-lodge-living-room-reclaimed, reclaimed-herringbone-floor-portrait, flush-vent-wide-plank-window, open-stair-glass-rail, random-width-reclaimed-library, hex-tile-into-reclaimed-wood, end-grain-block-floor, versailles-pattern-dark-floor, chevron-floor-dining, chevron-light-floor-closeup.

The original file names hint at more projects ("mountain lodge", "emilypushlinch", which may mean a client in Puslinch). We use neither as a fact; both are questions for the owner.

## 6. Service mapping (old → new)

| Old page | New home |
|---|---|
| Patterned Flooring | Service page + Journal post "Herringbone, chevron or Versailles: how to choose" + Pattern Studio |
| Staircases and Recaps | Service page + Journal post "Recap or rebuild: what your stairs need" |
| Reclaimed Hardwood | Service page + Journal post "Why reclaimed wood behaves differently" |
| Flushmount Vents | Service page (short; no Journal post) |
| Custom Finishes | Service page + Journal post "Oil stain or penetrating oil: choosing a finish" |
| Professional Installation | Process page (4 steps on the old site become 5) |
| FAQ | Split across service pages and Start a project |
| Gallery | Work + case studies |
| Testimonials | Attached to projects and services |
| Contact | Start a project + footer |
