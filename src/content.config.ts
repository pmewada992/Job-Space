import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const jobs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/jobs" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    company_name: z.string(),
    role_title: z.string(),
    location: z.string(),
    // Freeform (e.g. "Fresher", "1-3 yrs", "Senior") rather than a strict enum, so
    // wording can vary by post without a schema change.
    experience_level: z.string(),
    // Drives /category/[role-type] hub pages and the homepage sector sections.
    // Kept as a string (not an enum) per PRD §5.2 "extensible" role-type hubs.
    role_category: z.string(),
    // Drives /jobs-by-industry sector filtering (Phase 2+).
    industry: z.string(),
    tags: z.array(z.string()).default([]),
    apply_url: z.string().url(),
    published_date: z.coerce.date(),
    // Freshness signal per PRD §6 "Content SEO" — optional, falls back to published_date.
    updated_date: z.coerce.date().optional(),
    // Feeds JobPosting `validThrough` (schema.org) when known — optional since not every
    // alert states an expiry.
    valid_through: z.coerce.date().optional(),
    featured_image: z.string().optional(),
    meta_description: z.string().max(160),
    // Supports the pending/review publishing workflow from PRD §5.4 — draft posts are
    // excluded from production builds but visible in local dev.
    draft: z.boolean().default(false),
  }),
});

export const collections = { jobs };
