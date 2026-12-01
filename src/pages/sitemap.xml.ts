import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) => {
  const paths = [
    "/",
    "/docs/",
    "/docs/installation/",
    "/docs/usage/",
    "/docs/troubleshooting/",
    "/docs/development/",
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
