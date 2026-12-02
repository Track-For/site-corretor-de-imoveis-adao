import type { MetadataRoute } from "next";
import { absoluteUrl, isDemoCatalog, isPreview } from "@/lib/site";
import { getProperties } from "@/lib/repositories/properties";
import { propertyPath } from "@/lib/utils/format";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPreview) return [];

  const pages = ["/", "/sobre", "/servicos", "/contato"].map((path) => ({
    url: absoluteUrl(path),
  }));
  if (isDemoCatalog) return pages;

  const properties = await getProperties();

  return [
    ...pages,
    { url: absoluteUrl("/imoveis") },
    ...properties
      .filter(({ status }) => status !== "draft" && status !== "inactive")
      .map(({ slug, updatedAt }) => {
        const lastModified = new Date(updatedAt);
        return {
          url: absoluteUrl(propertyPath(slug)),
          lastModified: Number.isNaN(lastModified.getTime()) ? undefined : lastModified,
        };
      }),
  ];
}
