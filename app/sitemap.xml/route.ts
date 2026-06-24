const paths = [
  "/",
  "/services",
  "/menu",
  "/reservation",
  "/traiteur",
  "/a-propos",
  "/actualites",
  "/location-velo",
  "/livraison",
];

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const urls = paths
    .map((path) => `  <url><loc>${baseUrl}${path}</loc><changefreq>weekly</changefreq></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
