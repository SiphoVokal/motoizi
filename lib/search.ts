import type { Car } from "./cars";

// What Next.js gives us for the "?make=Toyota&fuel=Diesel" part of a URL
export type SearchParams = Record<string, string | string[] | undefined>;

export type Filters = {
  make: string;
  body: string;
  maxPrice: number | null;
  transmission: string;
  fuel: string;
  sort: string;
  page: number;
};

export const PAGE_SIZE = 6;

export const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "mileage-low", label: "Lowest mileage" },
];

// A URL value can be a string, a list of strings, or missing. We want one string.
function getText(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

// Turn the URL into a clean Filters object
export function parseFilters(params: SearchParams): Filters {
  const maxPrice = Number(getText(params.maxPrice));
  const page = Number(getText(params.page));

  return {
    make: getText(params.make),
    body: getText(params.body),
    maxPrice: maxPrice > 0 ? maxPrice : null,
    transmission: getText(params.transmission),
    fuel: getText(params.fuel),
    sort: getText(params.sort) || "newest",
    page: page >= 1 ? Math.floor(page) : 1,
  };
}

// Turn Filters back into "?make=Toyota&page=2" (used for pagination links)
export function filtersToQuery(filters: Filters, page: number): string {
  const query = new URLSearchParams();

  if (filters.make) query.set("make", filters.make);
  if (filters.body) query.set("body", filters.body);
  if (filters.maxPrice) query.set("maxPrice", String(filters.maxPrice));
  if (filters.transmission) query.set("transmission", filters.transmission);
  if (filters.fuel) query.set("fuel", filters.fuel);
  if (filters.sort !== "newest") query.set("sort", filters.sort);
  if (page > 1) query.set("page", String(page));

  const text = query.toString();
  return text ? `?${text}` : "";
}

function sortCars(cars: Car[], sort: string): Car[] {
  const copy = [...cars]; // never change the original list

  switch (sort) {
    case "price-low":
      return copy.sort((a, b) => a.price - b.price);
    case "price-high":
      return copy.sort((a, b) => b.price - a.price);
    case "mileage-low":
      return copy.sort((a, b) => a.mileage - b.mileage);
    default:
      return copy.sort((a, b) => b.year - a.year);
  }
}

// Keep only the cars that match every filter the visitor chose
export function filterCars(cars: Car[], filters: Filters): Car[] {
  const matches = cars.filter((car) => {
    if (filters.make && car.make.toLowerCase() !== filters.make.toLowerCase()) return false;
    if (filters.body && car.bodyType !== filters.body) return false;
    if (filters.maxPrice && car.price > filters.maxPrice) return false;
    if (filters.transmission && car.transmission !== filters.transmission) return false;
    if (filters.fuel && car.fuel !== filters.fuel) return false;
    return true;
  });

  return sortCars(matches, filters.sort);
}

// Cut the list down to just the cars on the current page
export function paginate(cars: Car[], page: number) {
  const totalPages = Math.max(1, Math.ceil(cars.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;

  return {
    items: cars.slice(start, start + PAGE_SIZE),
    current,
    totalPages,
  };
}
