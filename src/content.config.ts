import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const serviceSlug = z.enum([
  'patterned-flooring',
  'staircases-and-recaps',
  'reclaimed-hardwood',
  'flush-mount-vents',
  'custom-finishes',
  'installation',
]);

/** Project case studies. Groupings are drafts until the owner confirms them (draft: true). */
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    draft: z.boolean().default(true),
    confidence: z.enum(['high', 'medium', 'low']),
    order: z.number(),
    featured: z.boolean().default(true),
    cover: z.string(),
    coverAlt: z.string(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    services: z.array(serviceSlug),
    facts: z.object({
      location: z.string(),
      species: z.string(),
      pattern: z.string(),
      area: z.string(),
      timeline: z.string(),
    }),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    line: z.string(),
    order: z.number(),
    cover: z.string(),
    coverAlt: z.string(),
    /** When set, the tile links here instead of a service page (Installation → Process). */
    href: z.string().optional(),
    source: z.string().url(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    order: z.number(),
    cover: z.string(),
    coverAlt: z.string(),
    service: serviceSlug,
    project: z.string(),
    source: z.string().url(),
    /** Publication date, kept for the Journal index only. Never shown in homepage teasers. */
    date: z.coerce.date().optional(),
  }),
});

export const collections = { work, services, journal };
