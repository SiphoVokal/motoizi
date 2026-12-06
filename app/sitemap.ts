import type { MetadataRoute } from "next";
import { allCars } from "@/lib/cars";
import { siteUrl } from "@/lib/site";

// Lists our pages for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/cars-for-sale`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/cars-for-rent`, changeFrequency: "daily", priority: 0.9 },
  ];

  const carPages: MetadataRoute.Sitemap = allCars.map((car) => ({
    url: `${siteUrl}/cars/${car.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...pages, ...carPages];
}
