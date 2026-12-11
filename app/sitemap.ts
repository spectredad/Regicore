import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "company",
    "start",
    "terms",
    "law",
    "law/start",
    "faq",
    "services/ai-seo",
    "hardest-working-seo-expert-bangalore",
    "luckiest-man-in-bangalore",
  ].map((path) => ({ url: "https://www.regicore.com/" + path }));
}
