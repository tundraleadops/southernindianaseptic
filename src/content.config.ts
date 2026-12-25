import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cities' }),
  schema: z.object({
    cityName: z.string(),
    slug: z.string(),
    countyName: z.string(),
    state: z.string().default('IN'),
    seoTitle: z.string(),
    metaDescription: z.string(),
    h1: z.string(),
    intro: z.string(),
    roadAccess: z.string(),
    frostDepthInches: z.number(),
    frostCodeRef: z.string(),
    healthDepartment: z.object({
      name: z.string(),
      division: z.string(),
      url: z.string().url(),
      phone: z.string(),
      hours: z.string(),
      permitSummary: z.string(),
      installerRegistration: z.string(),
    }),
    sewerCoverage: z.object({
      utilityName: z.string(),
      utilityUrl: z.string().url(),
      summary: z.string(),
      septicAreas: z.string(),
      note: z.string(),
    }),
    soilAndGroundwater: z.object({
      summary: z.string(),
      lotNotes: z.string(),
      sourceLabel: z.string(),
      sourceUrl: z.string().url(),
    }),
    nearbyPublishedSlugs: z.array(z.string()),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .min(3),
    heroPhoto: z
      .object({
        filename: z.string(),
        alt: z.string(),
        width: z.number(),
        height: z.number(),
      })
      .optional(),
    lastReviewed: z.string(),
  }),
});

export const collections = { cities };
