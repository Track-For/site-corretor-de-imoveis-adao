import type { Property } from "@/lib/domain/property";

export function propertyLocation(property: Property, includeAddress = false) {
  return [
    includeAddress ? property.address : undefined,
    property.neighborhood,
    property.city,
    property.state,
  ]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(", ");
}
