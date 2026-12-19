# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (latest stable), static output only, Node LTS. Plain CSS with custom properties; self-hosted fonts via Fontsource; Astro image pipeline; vanilla JS (about 15 KB total), every page readable with JS off; content collections, one folder per project. Hosted on GitHub Pages (repo `portfolio-website`, base path `/portfolio-website/`) via GitHub Actions. No React, Vue, Tailwind, CMS, database, paid services or trackers. Source: WEBSITE_BUILD_PROMPT.md § 2.

## Users

1. **Hiring managers at landscape design firms**, including international firms. They skim for 60 to 90 seconds and need to see real projects, what Rushikesh personally did on each, and technical depth (drawings), so he reads as more than a fresher.
2. **Private and corporate clients in Hyderabad** looking for a landscape designer who can take a site from brief to execution.

## Product Purpose

The portfolio of Kurapati Rushikesh Teja, a landscape designer and horticulturist based in Hyderabad, Telangana, India. Success: a visitor quickly sees real projects, his role on each and his drawings, then contacts him in one tap (WhatsApp, call, email) or downloads his resume or portfolio PDF.

## Positioning

A horticulturist who designs: every layout starts from the plant (light, space, real upkeep), and one person carries a project from brief, site study and drawings through BOQ and execution. Tagline: "Plants first. Then the design."

## Operating Context

- Freelance since Nov 2024; 25+ projects across residential, farmhouse, hospitality, healthcare and commercial sites.
- Tools: AutoCAD, SketchUp, Blender, Canva, AI-assisted workflows.
- Deliverables: site study, planting plans, landscape layouts (hardscape, plumbing, lighting, irrigation), quantity BOQs and estimates, site execution.
- The owner updates the site about once every two months, so it must be simple and hard to break. Images arrive through a fixed-name photos folder (`D:\Oasis_Application\7_Website_Photos`) synced by `npm run photos`.

## Capabilities and Constraints

- Home page, a Projects index (`/projects/`), seven project pages (`/projects/<slug>/`), drawing-set pages for Kompally (`/projects/kompally-residence/<set>/`, 8 sets, 44 sheets), About, 404, a "More projects" table, PDF downloads.
- Interactive pieces: floating WhatsApp link, call and email links, before/after slider (only for identically framed pairs), MEK variation switcher, lightbox, drawing viewer, filter chips. No pop-ups, cookie banners, other chat widgets, autoplay, sound or scroll-jacking.
- Every image is a fixed-name slot; missing images show a calm placeholder (galleries just omit them).
- LinkedIn link hidden behind `showLinkedIn: false` until the owner enables it.
- Open: MEK facade 02 and entrance 02 plant lists; Royal Villas plant list and photos.

## Brand Commitments

- Name: "Rushikesh Teja" (wordmark); "Kurapati Rushikesh Teja" in About and metadata.
- Voice: plain, confident, specific, first person; British/Indian spelling; no hype words, exclamation marks or emoji.
- Visual identity: delegated to the Hallmark build by the owner (the colours and fonts in the brief are a reference only, not binding).

## Evidence on Hand

- All project facts in WEBSITE_BUILD_PROMPT.md § 4 are final: do not add, round or embellish.
- Photos and drawings already in `D:\Oasis_Application\7_Website_Photos` (home hero and portrait; MEK, Kompally, Jubilee Hills, Terrace, Continental, Pedda Amberpet images); PDFs in its `pdfs` folder.
- Absent, never to be invented: testimonials, quotes, client logos, awards, metrics beyond those stated (25+ projects, 2 years in practice, 15 days fastest delivery).

## Product Principles

1. Truth over polish: never present a concept, render or model as built; status tags must match the brief; Continental's planting is always stated as artificial.
2. Client privacy: never show client names; crop drawings to the drawing area.
3. Show the work and the role: every project says what he personally did.
4. Layouts are landscape layouts (hardscape, plumbing, lighting, irrigation), never "engineering".
5. Durable and easy to update: missing facts show nothing on the live site and stay as TODOs in content.

## Accessibility & Inclusion

WCAG 2.1 AA: contrast, visible focus, skip link, full keyboard operation of every interactive piece, `prefers-reduced-motion` respected, no layout shift. Lighthouse mobile targets: performance 95+, accessibility, best practices and SEO 100.
