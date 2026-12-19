# How to update the website

Plain steps for the jobs you will do every couple of months. In each case you can also open Claude Code in `D:\portfolio-website` and say what you want; it reads CLAUDE.md and this file first.

## See the site on your computer

```
cd D:\portfolio-website
npm run build
npm run preview
```

Open http://localhost:4321/portfolio-website/ in your browser. Press Ctrl+C in the terminal to stop.

## Add or replace photos

1. Put the picture in `D:\Oasis_Application\7_Website_Photos\<project folder>\`, named exactly as in IMAGES.md (each folder also has a `_FILE_NAMES.txt` listing the names). `.jpg`, `.jpeg`, `.png` and `.webp` all work; 2000 px or more on the long side is best.
2. Run `npm run photos`. It copies the pictures in, refuses AI-edited files (names starting "Transform" or "Treat") and lists what is still missing.
3. Run `npm run build`, check the preview, then publish (below).

Drawings: export only the drawing area, never the title block (it carries the client's name). Before and after pairs: same spot, same height, same angle.

## Add a project

In Claude Code, type `/add-project`. It asks for the facts, creates the folder and content file, tells you the photo names, builds and shows you the result before anything is published.

By hand: copy a folder in `src/content/projects/` (e.g. `jubilee-hills-residence`), rename it with the new slug, edit `index.md` (title, facts, status, text, picture names), add its rows to `scripts/slots.mjs`, create its photos folder, then run `npm run photos` and `npm run build`.

Status must be one of: `installed`, `installed-artificial`, `plan`, `concept`, `under-design`, `visualisation`. Never mark a design, render or plan as installed.

## Fill in a missing fact

Search the content files for `TODO`. Replace the TODO comment with the real value (e.g. add `software: AutoCAD` under `facts:`). Anything still marked TODO stays hidden on the site.

## Replace the PDFs

Put the new files in `D:\Oasis_Application\7_Website_Photos\pdfs\` with the same names (`Rushikesh_Teja_Resume.pdf`, `Rushikesh_Teja_Landscape_Portfolio_2026.pdf`), run `npm run photos`, then build and publish. If you rename a PDF, change `resumePdf` / `portfolioPdf` in `src/site.config.ts`.

## Change contact details

Edit `src/site.config.ts`: email, phone (display and tel versions), WhatsApp number and message, city.

## Turn on LinkedIn

In `src/site.config.ts` set `showLinkedIn: true` (check the `linkedIn` address first).

## Publish

```
git add -A
git commit -m "Describe the change"
git push
```

GitHub builds and publishes automatically in about two minutes (the Actions tab shows progress).

## Add a custom domain later

1. Buy the domain and, at the registrar, add the DNS records GitHub lists under the repository's Settings → Pages → Custom domain.
2. Enter the domain in that box and tick "Enforce HTTPS".
3. In `.github/workflows/deploy.yml`, change `SITE_URL` to `https://yourdomain.com` and `BASE_PATH` to `/`.
4. Commit and push.
