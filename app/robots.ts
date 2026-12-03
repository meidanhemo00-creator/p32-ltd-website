import type { MetadataRoute } from "next";

// Statically generated into robots.txt at build (output: "export").
// Everything is public and indexable; the sitemap and canonical host are
// declared so crawlers resolve one canonical origin.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://p32.ltd/sitemap.xml",
    host: "https://p32.ltd",
  };
}
