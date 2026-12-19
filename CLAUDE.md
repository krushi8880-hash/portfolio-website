# Portfolio website: standing rules

Portfolio of Kurapati Rushikesh Teja, landscape designer and horticulturist, Hyderabad. Product truth is in PRODUCT.md; the visual system is in DESIGN.md; how to update is in HOW_TO_UPDATE.md. The original brief is `D:\Oasis_Application\6_Website\WEBSITE_BUILD_PROMPT.md`.

## Content rules (override everything)

- Never invent facts, numbers, clients, quotes, testimonials, awards, certifications, logos or "trusted by" strips. The only figures are: 25+ projects, 2 years in practice, 15 days fastest delivery.
- Never present a concept, render or 3D model as built. Status per project: MEK Warehouse = Concept; Kompally residence = Under design; Pedda Amberpet farmhouse = Landscape plan (never say built); Jubilee Hills = Installed; Terrace garden Vanasthalipuram = Design visualisation; Continental Hospitals = Installed, artificial planting at the client's brief (always say artificial); Royal Villas = Installed.
- Never show client names. Kompally is "Kompally residence". Drawings are cropped to the drawing area (title blocks carry client names).
- Refuse images whose file names begin "Transform" or "Treat" (AI-edited) and tell the owner.
- Layouts are landscape layouts (hardscape, plumbing, lighting, irrigation). Never "engineering".
- Spellings: Kompally, Pedda Amberpet, Kondamallepally, Rajendranagar, SKLTGHU, Navaratnaa, Agriprovision, Vanasthalipuram, Nanakramguda, Kurmalguda, Shamshabad.
- A missing fact shows nothing on the live site: leave a `TODO` in the content file and report it.
- Voice: plain, specific, first person, British/Indian spelling, no hype words, no exclamation marks, no emoji. Botanical names in italics.

## Stack (do not change without asking)

- Astro, static output, plain CSS with tokens in `src/styles/tokens.css`, self-hosted Fontsource fonts, Astro image pipeline, vanilla JS only (about 15 KB), every page readable with JS off.
- Content collections: `src/content/projects/<slug>/index.md` plus `images/`.
- GitHub Pages under base `/portfolio-website/`; every internal link goes through the base-aware helper in `src/lib/url.ts`.
- No React, Vue, Tailwind, CMS, database, trackers, pop-ups, cookie banners, autoplay or sound.
- Run `npm run build` before saying anything is done.

## Images

- Source folder: `photosDir` in `src/site.config.ts` (default `D:\Oasis_Application\7_Website_Photos`), one subfolder per project plus `home` and `pdfs`, fixed file names (see IMAGES.md). Extensions .jpg/.jpeg/.png/.webp, matched by base name.
- `npm run photos` copies them in and updates IMAGES.md. Run it whenever the owner says "I added photos".
- `<Slot>` renders an optimised image or a calm placeholder at the right ratio (label in dev only). Missing gallery images are omitted. Comparisons and sliders hide until both images exist. `drawing-*` slots sit on white and open in the drawing viewer.
- Before/after slider only for identically framed pairs; otherwise a two-up "Today / Proposed" comparison.

## Interactive pieces

WhatsApp floating link (`https://wa.me/916301164099`, aria-label "Chat on WhatsApp", hides over the footer), tel and mailto links, before/after slider on a native range input, MEK variation tabs (stacked without JS), lightbox (Esc, arrows, swipe, focus trap and return), drawing viewer (zoom, pan, "Open full size" link), filter chips (anchor links without JS). Every control ships default, hover, focus-visible, active and reduced-motion states.

## Every two months

Read this file and HOW_TO_UPDATE.md, make the change, run `npm run photos` and `npm run build`, show the result locally, run `/impeccable audit` on changed pages, then commit and push.
