import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import type { Property } from "@/lib/domain/property";
import { propertyLocation } from "@/lib/utils/location";
import {
  formatCurrency,
  propertyPath,
  propertyTypeLabels,
  purposeLabels,
  statusLabels,
} from "@/lib/utils/format";

export function PropertyCard({
  property,
  priority = false,
  featured = false,
}: {
  property: Property;
  priority?: boolean;
  featured?: boolean;
}) {
  const validImages = property.images.filter((image) => image.trim().length > 0);
  const primaryImage = validImages[0];
  const hoverImage = validImages[1] || primaryImage;

  return (
    <article className={`property-card ${featured ? "property-card--featured" : ""}`}>
      <Link
        href={propertyPath(property.slug)}
        className="property-card__media"
        data-track="select_property"
        data-property-code={property.slug}
      >
        {primaryImage ? (
          <>
            <Image
              src={primaryImage}
              alt={property.title}
              fill
              preload={priority}
              sizes={featured ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 768px) 100vw, 33vw"}
              className="property-card__image property-card__image--primary"
            />
            <Image
              src={hoverImage}
              alt=""
              fill
              sizes={featured ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 768px) 100vw, 33vw"}
              className="property-card__image property-card__image--hover"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="property-card__placeholder">Imagem indisponível</div>
        )}
        <span className="property-card__badge">{purposeLabels[property.purpose]}</span>
      </Link>

      <div className="property-card__content">
        <div className="property-card__meta">
          <span>{purposeLabels[property.purpose]}</span>
          <span>{propertyTypeLabels[property.propertyType]}</span>
          <span>{statusLabels[property.status]}</span>
        </div>

        <strong className="property-card__price">
          {formatCurrency(property.price, property.purpose)}
        </strong>
        <p className="property-card__location"><MapPin size={15} aria-hidden="true" />{propertyLocation(property)}</p>
        <Link href={propertyPath(property.slug)} className="property-card__title">
          <h3>{property.title}</h3>
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
