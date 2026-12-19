// Finds a picture by folder and slot name (file extension ignored).
import type { ImageMetadata } from 'astro';

const projectFiles = import.meta.glob<ImageMetadata>('/src/content/projects/*/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const homeFiles = import.meta.glob<ImageMetadata>('/src/assets/home/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });

const map = new Map<string, ImageMetadata>();
const base = (p: string) => p.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase();
for (const [path, img] of Object.entries(projectFiles)) {
  const slug = path.split('/')[4];
  map.set(`${slug}/${base(path)}`, img);
}
for (const [path, img] of Object.entries(homeFiles)) map.set(`home/${base(path)}`, img);

export const findImage = (folder: string, slot: string) => map.get(`${folder}/${slot.toLowerCase()}`);
export const hasImage = (folder: string, slot: string) => map.has(`${folder}/${slot.toLowerCase()}`);

// A project's lead picture: its hero, else the first gallery picture or drawing that exists.
export const leadImage = (slug: string, fallbacks: string[] = []) => {
  for (const s of ['hero', ...fallbacks]) {
    const img = findImage(slug, s);
    if (img) return { slot: s, img };
  }
  return null;
};
