import type { MetadataRoute } from "next";
import { absoluteUrl, isPreview } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: ["*", "OAI-SearchBot"].map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/admin/", "/api/"],
    })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
