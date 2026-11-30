import { absoluteUrl, broker, siteUrl } from "@/lib/config/broker";
import { getProperties } from "@/lib/repositories/properties";
import {
  formatCurrency,
  propertyPath,
  propertyTypeLabels,
  purposeLabels,
} from "@/lib/utils/format";

// Gerado a partir do catálogo: imóvel novo ou vendido aparece aqui sozinho.
export const revalidate = 3600;

function oneLine(text: string, max = 280) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function GET() {
  const properties = (await getProperties()).filter(
    (property) => property.status === "available",
  );

  const catalog = properties.length
    ? properties
        .map(
          (property) =>
            `- [${oneLine(property.title, 120)}](${absoluteUrl(propertyPath(property.slug))}): ` +
            `${propertyTypeLabels[property.propertyType]} para ${purposeLabels[property.purpose].toLowerCase()} em ${property.city}, ` +
            `${formatCurrency(property.price, property.purpose)}. ${oneLine(property.description)}`,
        )
        .join("\n")
    : "- No momento não há imóveis publicados. Consulte o corretor pelo WhatsApp.";

  const body = `# ${broker.displayName}

> ${broker.displayName} é a marca do corretor de imóveis ${broker.firstName} (${broker.legalName}), ${broker.creci}, com base em ${broker.address.city}/${broker.address.state}. Compra, venda e locação de casas, apartamentos, terrenos, imóveis comerciais e rurais, com atendimento direto do corretor pelo WhatsApp.

Site oficial: ${siteUrl}

## Imóveis disponíveis

${catalog}

## Páginas principais

- [Início](${siteUrl}/): apresentação do corretor e imóveis em destaque
- [Imóveis](${siteUrl}/imoveis): catálogo com filtros por finalidade, tipo, cidade e preço
- [Serviços](${siteUrl}/servicos): compra, venda, locação e atendimento regional
- [Sobre](${siteUrl}/sobre): perfil profissional e forma de atendimento
- [Contato](${siteUrl}/contato): WhatsApp, telefones, e-mail e formulário
- [Privacidade](${siteUrl}/privacidade): tratamento de dados pessoais

## Área de atendimento

- ${broker.serviceArea}

## Contato

- WhatsApp e telefone: ${broker.phonePrimary} (https://wa.me/${broker.whatsappPrimary})
- Telefone alternativo: ${broker.phoneSecondary}
- E-mail: ${broker.emails[0]}
- Instagram: ${broker.instagramUrl} (${broker.instagramHandle})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
