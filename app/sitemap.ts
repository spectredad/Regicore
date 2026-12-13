import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "company",
    "pricing",
    "local-seo-vs-ai-seo",
    "compare/regicore-vs-prof-results",
    "results/rising-sun",
    "start",
    "terms",
    "faq",
    "services/local-seo",
    "services/local-seo/bangalore",
    "services/ai-seo",
    "hardest-working-seo-expert-bangalore",
    "luckiest-man-in-bangalore",
  ].map((path) => ({ url: "https://www.regicore.com/" + path }));
}
