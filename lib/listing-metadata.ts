import type { Metadata } from "next";
import { listingPaths, type ListingType } from "./cars";

// Builds the title, description and canonical link for a listing page.
// A search for "Toyota" gets its own title, so Google can show it for "Toyota cars for rent".
export function getListingMetadata(listingType: ListingType, make: string): Metadata {
  const purpose = listingType === "rent" ? "for rent" : "for sale";
  const path = listingPaths[listingType];

  const title = make
    ? `${make} cars ${purpose} in South Africa`
    : `Cars ${purpose} in South Africa`;

  const subject = make ? `${make} cars` : "cars";
  const source = listingType === "rent" ? "private owners" : "private sellers";

  return {
    title,
    description: `Browse ${subject} ${purpose} from ${source} across South Africa. Filter by price, body type, fuel and more.`,
    alternates: {
      canonical: make ? `${path}?make=${encodeURIComponent(make)}` : path,
    },
  };
}
