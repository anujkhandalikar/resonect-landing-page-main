import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Resonect AI",
    short_name: "Resonect",
    description: "Outcome as a Service for traditional industries.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F5F0",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
