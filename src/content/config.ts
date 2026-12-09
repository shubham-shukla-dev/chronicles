import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'Painting',
      'Digital Art',
      'Illustration',
      'Sculpture',
      'Design',
      'Other',
    ]),
    year: z.number(),
    medium: z.string(), // e.g., "Oil on Canvas" or "Procreate & Blender"
    dimensions: z.string().optional(), // e.g., "24 x 36 in"
    summary: z.string().max(220),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
    externalUrl: z.string().url().optional(),
  }),
});

const education = defineCollection({
  type: 'content',
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    field: z.string().optional(),
    startYear: z.number(),
    endYear: z.union([z.number(), z.literal('Present')]),
    location: z.string(),
    highlights: z.array(z.string()).default([]),
    imageName: z.string().optional(),
    order: z.number().default(99),
  }),
});

const sports = defineCollection({
  type: 'content',
  schema: z.object({
    sport: z.string(),
    roleOrPosition: z.string().optional(),
    level: z.string(), // e.g., "State Level", "University Varsity"
    yearsActive: z.string(), // e.g., "2019 – Present"
    medalsOrHonors: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

const achievements = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    date: z.string(), // e.g., "2025-11" or "Nov 2025"
    category: z.enum(['Art', 'Sports', 'Academic', 'Community']),
    description: z.string(),
    credentialUrl: z.string().url().optional(),
    imageName: z.string().optional(),
    order: z.number().default(99),
  }),
});

const skills = defineCollection({
  type: 'data',
  schema: z.object({
    groups: z.array(
      z.object({
        category: z.string(), // e.g., "Traditional Media", "Digital Tools", "Soft Skills"
        items: z.array(
          z.object({
            name: z.string(),
            level: z.enum(['Core', 'Proficient', 'Familiar']).optional(),
            years: z.number().optional(),
          })
        ),
      })
    ),
  }),
});

export const collections = {
  projects,
  education,
  sports,
  achievements,
  skills,
};
