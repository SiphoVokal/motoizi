import type { Metadata } from "next";
import CarListing from "@/components/CarListing";
import { carsForSale } from "@/lib/cars";
import { getListingMetadata } from "@/lib/listing-metadata";
import { parseFilters, type SearchParams } from "@/lib/search";

type Props = {
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filters = parseFilters(await searchParams);
  return getListingMetadata("sale", filters.make);
}

export default async function CarsForSalePage({ searchParams }: Props) {
  const filters = parseFilters(await searchParams);

  return <CarListing cars={carsForSale} filters={filters} listingType="sale" />;
}
