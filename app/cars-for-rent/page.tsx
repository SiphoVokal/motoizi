import type { Metadata } from "next";
import CarListing from "@/components/CarListing";
import { carsForRent } from "@/lib/cars";
import { getListingMetadata } from "@/lib/listing-metadata";
import { parseFilters, type SearchParams } from "@/lib/search";

type Props = {
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filters = parseFilters(await searchParams);
  return getListingMetadata("rent", filters.make);
}

export default async function CarsForRentPage({ searchParams }: Props) {
  const filters = parseFilters(await searchParams);

  return <CarListing cars={carsForRent} filters={filters} listingType="rent" />;
}
