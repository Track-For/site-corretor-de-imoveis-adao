import { broker } from "@/lib/config/broker";
import { absoluteUrl, isDemoCatalog, site } from "@/lib/site";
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
  const properties = isDemoCatalog ? [] : await getProperties({ status: "available" });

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

> ${site.description} O atendimento inclui casas, apartamentos, terrenos, imóveis comerciais e rurais.

Site oficial: ${absoluteUrl("/")}

## Imóveis disponíveis

${catalog}

## Páginas principais

- [Início](${absoluteUrl("/")}): apresentação do corretor e imóveis em destaque
- [Imóveis](${absoluteUrl("/imoveis")}): catálogo com filtros por finalidade, tipo, cidade e preço
- [Serviços](${absoluteUrl("/servicos")}): compra, venda, locação e atendimento regional
- [Sobre](${absoluteUrl("/sobre")}): perfil profissional e forma de atendimento
- [Contato](${absoluteUrl("/contato")}): WhatsApp, telefones, e-mail e formulário
- [Perguntas frequentes](${absoluteUrl("/#faq-title")}): busca, anúncio, visita, tipos de imóvel e regiões atendidas
- [Privacidade](${absoluteUrl("/privacidade")}): tratamento de dados pessoais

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
