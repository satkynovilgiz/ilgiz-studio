import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#0d1530",
    theme_color: "#0d1530",
    shortcuts: [
      { name: "Projects", url: "/#finder" },
      { name: "Price Calculator", url: "/#calculator" },
      { name: "Contact", url: "/#mail" },
    ],
    icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
