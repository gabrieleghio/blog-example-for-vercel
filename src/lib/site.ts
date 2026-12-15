// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time, so canonical URLs,
// the sitemap and the feed point at the right domain without configuration.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Contour",
  description: "Notes on walking, mapmaking and finding the way.",
  url: productionHost ? `https://${productionHost}` : "http://localhost:3000",
};
