// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<user>.github.io/portfolio-website/
// The deploy workflow sets SITE_URL from the repository owner. When a custom
// domain is added, set SITE_URL to it and BASE_PATH to "/" (see HOW_TO_UPDATE.md).
const site = process.env.SITE_URL || 'https://example.github.io';
const base = process.env.BASE_PATH ?? '/portfolio-website';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
