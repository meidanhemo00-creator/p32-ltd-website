import type { MetadataRoute } from "next";

// Single-page site: one canonical URL. Statically generated into sitemap.xml
// at build (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://p32.ltd",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
