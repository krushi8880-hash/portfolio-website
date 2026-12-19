// npm run photos: copy pictures and PDFs from the photos folder into the site,
// then report which slots are filled and rewrite IMAGES.md.
import { readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import { slots } from './slots.mjs';

const root = process.cwd();
const cfg = readFileSync(join(root, 'src/site.config.ts'), 'utf8');
const photosDir = (cfg.match(/photosDir:\s*'([^']+)'/) || [])[1]?.replace(/\\\\/g, '\\');
if (!photosDir) { console.error('photosDir not found in src/site.config.ts'); process.exit(1); }

const IMG = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const dest = (folder) => folder === 'home' ? join(root, 'src/assets/home') : folder === 'pdfs' ? join(root, 'public') : join(root, 'src/content/projects', folder, 'images');
const refused = [];
let copied = 0;

const folders = [...new Set(slots.map((s) => s[0]))];
const sourceExists = existsSync(photosDir);
if (!sourceExists) console.warn(`Photos folder not found: ${photosDir}\nNothing copied; the report shows what is already in the site.\n`);

for (const folder of folders) {
  const src = join(photosDir, folder);
  if (sourceExists && !existsSync(src)) mkdirSync(src, { recursive: true });
  // A small list of expected names in every source folder, so it is clear what goes where.
  if (sourceExists) {
    const names = slots.filter((s) => s[0] === folder).flatMap((s) => s[1].map((n) => `${n}${folder === 'pdfs' ? '.pdf' : ''}    ${s[2]} (${s[3]})`));
    writeFileSync(join(src, '_FILE_NAMES.txt'), `Name pictures in this folder exactly like this (any of .jpg .jpeg .png .webp):\r\n\r\n${names.join('\r\n')}\r\n`);
  }
  if (!sourceExists) continue;
  const out = dest(folder);
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(src)) {
    const ext = extname(f).toLowerCase();
    const p = join(src, f);
    if (!statSync(p).isFile()) continue;
    if (/^(transform|treat)/i.test(f)) { refused.push(`${folder}/${f}`); continue; }
    if (folder === 'pdfs' ? ext !== '.pdf' : !IMG.has(ext)) continue;
    const target = join(out, folder === 'pdfs' ? f : basename(f, extname(f)).toLowerCase() + ext);
    const s = statSync(p);
    if (existsSync(target) && statSync(target).size === s.size) continue;
    copyFileSync(p, target);
    copied++;
  }
}

// What is in the site now.
const present = (folder, name) => {
  const out = dest(folder);
  if (!existsSync(out)) return false;
  const files = readdirSync(out);
  if (folder === 'pdfs') return files.includes(`${name}.pdf`);
  return files.some((f) => IMG.has(extname(f).toLowerCase()) && basename(f, extname(f)).toLowerCase() === name.toLowerCase());
};

const rows = [];
let filled = 0, missing = 0;
const missingList = [];
for (const [folder, names, what, shape] of slots) {
  for (const n of names) {
    const ok = present(folder, n);
    ok ? filled++ : (missing++, missingList.push(`${folder}/${n}`));
    rows.push(`| ${folder} | ${n}${folder === 'pdfs' ? '.pdf' : ''} | ${what} | ${shape} | ${ok ? 'filled' : 'missing'} |`);
  }
}

writeFileSync(join(root, 'IMAGES.md'), `# Images

Every picture on the site comes from one folder on the PC, with fixed file names:

\`${photosDir}\\<folder>\\<file name>\`

Drop a picture in with the right name (any of .jpg, .jpeg, .png, .webp), then run \`npm run photos\`. A missing picture never breaks the site: its place shows a calm panel with a leaf, and empty gallery places are simply left out.

Rules: drawings are cropped to the drawing area (no title block, it carries the client's name); never use AI "photorealistic" edits (files whose names start "Transform" or "Treat" are refused); before/after pairs must be taken from exactly the same spot.

Status as of the last \`npm run photos\`: ${filled} filled, ${missing} missing.

| Folder | File name | What goes there | Shape and size | Status |
|---|---|---|---|---|
${rows.join('\n')}
`);

console.log(`Copied ${copied} new or changed file(s) from ${photosDir}`);
console.log(`Slots: ${filled} filled, ${missing} missing (see IMAGES.md)`);
if (missingList.length) console.log(`Missing:\n  ${missingList.join('\n  ')}`);
if (refused.length) console.log(`\nREFUSED (AI-edited images are not used as photos):\n  ${refused.join('\n  ')}`);
