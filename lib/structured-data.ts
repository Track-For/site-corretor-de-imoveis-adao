import { broker } from "./config/broker";
import { absoluteUrl, site } from "./site";

export const realEstateAgentId = absoluteUrl("/#imobiliaria");
const brokerId = absoluteUrl("/#corretor");
const websiteId = absoluteUrl("/#site");

export function homeStructuredData(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": realEstateAgentId,
        name: broker.displayName,
        description: site.description,
        url: absoluteUrl("/"),
        telephone: broker.phonePrimary,
        email: broker.emails[0],
        logo: absoluteUrl("/images/Logo_Adão-removebg-preview.png"),
        address: {
          "@type": "PostalAddress",
          addressLocality: broker.address.city,
          addressRegion: broker.address.state,
          addressCountry: broker.address.country,
        },
        areaServed: { "@type": "City", name: broker.address.city },
      },
      {
        "@type": "Person",
        "@id": brokerId,
        name: broker.legalName,
        jobTitle: "Corretor de imóveis",
        identifier: broker.creci,
        url: absoluteUrl("/sobre"),
        image: absoluteUrl("/images/Imagem Adão.jpg"),
        sameAs: [broker.instagramUrl],
        worksFor: { "@id": realEstateAgentId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: broker.displayName,
        url: absoluteUrl("/"),
        inLanguage: site.language,
        publisher: { "@id": realEstateAgentId },
      },
      {
        "@type": "Service",
        "@id": absoluteUrl("/servicos#atendimento"),
        url: absoluteUrl("/servicos"),
        name: "Compra, venda e locação de imóveis",
        provider: { "@id": realEstateAgentId },
        areaServed: { "@type": "City", name: broker.address.city },
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl("/#pagina"),
        url: absoluteUrl("/"),
        name: site.title,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": brokerId },
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
