import type { Metadata } from "next";
import { broker } from "./config/broker";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.douradoimoveis.imb.br";

export const site = {
  language: "pt-BR",
  locale: "pt_BR",
  title: `Imóveis em ${broker.address.city} | ${broker.displayName}`,
  description: `Compra, venda e locação de imóveis em Aparecida de Goiânia com atendimento direto de Adão de Souza Dourado, corretor ${broker.creci}. Outras regiões sob consulta.`,
  image: {
    url: "/images/hero-casa-conceitual.webp",
    alt: "Imagem conceitual de uma casa contemporânea",
  },
} as const;

export const isPreview = process.env.VERCEL_ENV === "preview";
export const isDemoCatalog = process.env.PROPERTY_DATA_SOURCE !== "supabase";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function pageMetadata({
  path,
  title,
  description,
  image = site.image,
  noIndex = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    description,
    alternates: { canonical: url },
    robots: isPreview || noIndex ? { index: false, follow: !isPreview } : undefined,
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: broker.displayName,
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
