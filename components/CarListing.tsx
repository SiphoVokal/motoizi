import Link from "next/link";
import { listingPaths, type Car, type ListingType } from "@/lib/cars";
import { filterCars, paginate, type Filters } from "@/lib/search";
import CarCard from "./CarCard";
import CarFilters from "./CarFilters";
import Pagination from "./Pagination";

type Props = {
  cars: Car[]; // every car of this kind, before filtering
  filters: Filters;
  listingType: ListingType;
};

// The page for browsing cars: heading, filters, results and pagination.
// Used by /cars-for-sale and /cars-for-rent.
export default function CarListing({ cars, filters, listingType }: Props) {
  const basePath = listingPaths[listingType];
  const purpose = listingType === "rent" ? "for rent" : "for sale";

  const matchingCars = filterCars(cars, filters);
  const { items, current, totalPages } = paginate(matchingCars, filters.page);

  const heading = filters.make
    ? `${filters.make} cars ${purpose}`
    : `Cars ${purpose} in South Africa`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">{heading}</h1>
      <p className="mt-2 text-gray-600">
        {matchingCars.length} {matchingCars.length === 1 ? "car" : "cars"} found
      </p>

      <div className="mt-6 gap-8 lg:grid lg:grid-cols-[18rem_1fr]">
        <aside className="mb-6 lg:mb-0">
          <CarFilters listingType={listingType} filters={filters} />
        </aside>

        <section aria-label="Search results">
          {items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>

              <Pagination basePath={basePath} filters={filters} current={current} totalPages={totalPages} />
            </>
          ) : (
            <div className="rounded-xl border border-gray-200 p-8 text-center">
              <h2 className="text-lg font-semibold">No cars match your filters</h2>
              <p className="mt-2 text-gray-600">Try removing a filter or searching for a different make.</p>
              <Link
                href={basePath}
                className="mt-4 inline-block rounded-full bg-accent-600 px-6 py-3 font-semibold text-white hover:bg-accent-700"
              >
                Clear all filters
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
