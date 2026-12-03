import type { MetadataRoute } from "next";

// Statically generated into manifest.webmanifest at build (output: "export").
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "P32 — Defense Solution Architects",
    short_name: "P32",
    description:
      "P32 — Defense Solution Architects. An objective, trusted executor that bridges complex operational needs with cutting-edge execution.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0b0c",
    theme_color: "#0a0b0c",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
