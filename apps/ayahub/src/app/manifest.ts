import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AYAHUB",
    short_name: "AYAHUB",
    description: "Private AI workspace for the AYA ecosystem.",
    start_url: "/",
    display: "standalone",
    background_color: "#080d13",
    theme_color: "#080d13",
    orientation: "any",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
    ]
  };
}
