import type { APIRoute } from "astro";
import { getPublishedJobs } from "../lib/jobs";
import { SITE } from "../site.config";

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      default:
        return "&quot;";
    }
  });
}

export const GET: APIRoute = async () => {
  const jobs = await getPublishedJobs();

  const items = jobs
    .slice(0, 30)
    .map((job) => {
      const url = new URL(`/jobs/${job.data.slug}`, SITE.domain).href;
      return `  <item>
    <title>${escapeXml(job.data.title)}</title>
    <link>${url}</link>
    <guid>${url}</guid>
    <description>${escapeXml(job.data.meta_description)}</description>
    <pubDate>${job.data.published_date.toUTCString()}</pubDate>
  </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${escapeXml(SITE.name)}</title>\n    <link>${SITE.domain}</link>\n    <description>${escapeXml(SITE.description)}</description>\n${items}\n  </channel>\n</rss>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
