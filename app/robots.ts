import type { MetadataRoute } from "next";
import { absoluteUrl, siteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/preview",
          "/api",
          "/r/",
          "/recruiter",
          "/es/reclutadores",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteUrl(),
  };
}
