import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const shot = z.object({ slot: z.string(), caption: z.string().optional(), alt: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    seoTitle: z.string().optional(),
    scope: z.string(), // the one-line scope on the card
    status: z.enum(['installed', 'concept', 'under-design', 'visualisation', 'plan', 'installed-artificial']),
    categories: z.array(z.enum(['corporate', 'residential', 'terrace', 'drawings'])),
    facts: z.object({
      location: z.string(),
      year: z.string(),
      type: z.string(),
      status: z.string(),
      role: z.string(),
      software: z.string().optional(),
    }),
    heroAlt: z.string(),
    pageHero: shot.optional(), // a different lead picture for the project page and its card (the home feature keeps "hero")
    card: z.string().optional(), // slot for the project's card in the lists, if it should differ from the page hero
    brief: z.string().optional(),
    whatIDid: z.string(),
    variations: z.array(z.object({
      element: z.string(),
      options: z.array(z.object({
        n: z.string(),
        label: z.string().optional(),
        slot: z.string(),
        alt: z.string(),
        plants: z.array(z.string()).optional(),
      })),
    })).optional(),
    comparison: z.object({ today: shot, proposed: shot }).optional(),
    slider: z.object({ before: shot, after: shot }).optional(),
    gallery: z.array(shot).default([]),
    drawings: z.array(shot.extend({ code: z.string().optional() })).default([]),
    drawingsLead: z.string().optional(), // line under the Drawings heading
  }),
});

export const collections = { projects };
