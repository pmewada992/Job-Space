import type { APIRoute } from "astro";
import { SITE } from "../site.config";

export const GET: APIRoute = () => {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", SITE.domain).href}\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain" },
  });
};
