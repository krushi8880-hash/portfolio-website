import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async ({ site }) => {
  const b = import.meta.env.BASE_URL.replace(/\/$/, '');
  const projects = await getCollection('projects');
  const paths = ['/', '/projects/', '/about/', ...projects.map((p) => `/projects/${p.id}/`)];
  const urls = paths.map((p) => `<url><loc>${new URL(b + p, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
