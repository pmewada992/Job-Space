import type { APIRoute } from "astro";
import { getPublishedJobs } from "../lib/jobs";
import { slugify } from "../lib/slugify";
import { SITE } from "../site.config";

const STATIC_PATHS = [
  "/",
  "/jobs",
  "/jobs-by-industry",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/disclaimer",
];

export const GET: APIRoute = async () => {
  const jobs = await getPublishedJobs();
  const companies = [...new Set(jobs.map((j) => j.data.company_name))];
  const locations = [...new Set(jobs.map((j) => j.data.location))];
  const categories = [...new Set(jobs.map((j) => j.data.role_category))];

  const paths = [
    ...STATIC_PATHS,
    ...jobs.map((j) => `/jobs/${j.data.slug}`),
    ...categories.map((c) => `/category/${c}`),
    ...companies.map((c) => `/company/${slugify(c)}`),
    ...locations.map((l) => `/location/${slugify(l)}`),
  ];

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, SITE.domain).href}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
