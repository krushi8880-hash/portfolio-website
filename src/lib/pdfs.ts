// A PDF button only shows when its file is in public/ (copied by `npm run photos`).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../site.config';
import { u } from './url';

const has = (f: string) => existsSync(join(process.cwd(), 'public', f));
export const pdfs = {
  resume: has(site.resumePdf) ? u(`/${site.resumePdf}`) : null,
  portfolio: has(site.portfolioPdf) ? u(`/${site.portfolioPdf}`) : null,
};
