import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    published: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
    announce: z.boolean().default(false),
    launch: z.boolean().default(false),
    order: z.number().int().default(100),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string().regex(/^(essay|product|research):[a-z0-9][a-z0-9/-]*$/)).default([]),
  }).refine((entry) => entry.draft || Boolean(entry.published && entry.description), {
    message: 'Published essays require a publication date and a description.',
  }),
});

export const collections = { essays };
