# Design system

Built with Hallmark (theme **Hedgerow**, colourway `hedge`), reviewed with Impeccable. Tokens live in `src/styles/tokens.css`; components and layout in `src/styles/site.css`, whose first lines record the Hallmark stamp, critique and waivers. Every colour and font goes through a token.

## World

A botanical field guide on a bench: a deep leaf-green page, cream ink, Prata names over a quiet Manrope, photographs in true colour, square frames, one chartreuse signal. Drawings always sit on a near-white sheet inside a cream band so they read like paper prints.

## Colour (tokens)

| Token | Use |
|---|---|
| `--color-paper` | Page ground (leaf green) |
| `--color-paper-2` | Banner, Approach band, footer |
| `--color-paper-3` | Wells, empty picture slots |
| `--color-ink` | Headings, the cream band's ground |
| `--color-ink-2` | Body text |
| `--color-muted` | Labels, captions |
| `--color-rule` | Hairlines |
| `--color-accent` | Chartreuse: primary button, list rules, focus, "Installed" tag border. Never running text, never a band |
| `--color-accent-deep` | Moss: the accent's stand-in on the cream band |
| `--color-sheet` | Drawing panels (near-white) |
| `--color-whatsapp` | The floating WhatsApp button only |

One accent only. "Not built" is shown by a dashed tag, never a second colour.

## Type

- Display: Prata 400 (self-hosted, `@fontsource/prata`), sentence case, roman only; never under 22px.
- Body: Manrope variable (`@fontsource-variable/manrope`) at 17px / 1.6; weights 400, 500, 700 only.
- Labels and captions: Manrope 500, a step smaller, sentence case, untracked; no uppercase eyebrows.
- Botanical names: italic in the body face, never inside a heading.
- Scale tokens: `--text-display`, `--text-section`, `--text-title`, `--text-lead`, `--text-sm`.

## Layout

- One container (`.container`, max 1440, gutter 64/24/16), twelve-column logic, one column gap (`--gap-columns`).
- Section rhythm: `--section-gap-s/-/-l`; bands take `--section-gap-s` padding.
- Home: hero (headline, one sentence, two actions, the home photograph) · Selected work index with filter chips · one project opened (Kompally) · Approach steps on the deep band · What I do rows · More projects table on the cream band · About split · footer mast.
- Project page: title and lead beside the lead picture · fact table · brief and what I did · variations / comparison / slider when they exist · project details · pictures · drawings on the cream band · next project.

## Components

`Slot` (picture or calm leaf placeholder), `Shot` (picture that opens in the viewer; omitted when missing), `StatusTag` (solid border = built, dashed = concept, plan, model or under design), `FactTable`, `Viewer` (lightbox and drawing zoom in one dialog), `WhatsApp`. All shown at `/styleguide/`.

## Controls

Pill buttons: primary chartreuse fill (one per screen), secondary chartreuse outline, quiet hairline. Every control has hover, focus-visible (instant 2px ring), active, disabled and reduced-motion states. Tabs and chips select by an outline, never a second fill.

## Motion

Still. State changes only (colour, underline, the nav bar tucking away), 220ms ease-out; nothing on scroll; `prefers-reduced-motion` removes the rest.

## Do not

Invent facts, show client names, call a render built, use AI "photorealistic" edits, add a second accent, use uppercase tracked labels, gradients, shadows or rounded photographs.
