import type { APIRoute } from "astro";
import { docs } from "../data/project";
export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/docs/", ...docs.map(({ slug }) => `/docs/${slug}/`)];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
