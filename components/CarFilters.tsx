import Link from "next/link";
import { bodyTypes, fuelTypes, listingPaths, makes, priceOptions, transmissions, type ListingType } from "@/lib/cars";
import { sortOptions, type Filters } from "@/lib/search";

const fieldClass =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-base";

type Props = {
  listingType: ListingType;
  filters: Filters;
};

export default function CarFilters({ listingType, filters }: Props) {
  const action = listingPaths[listingType]; // where the form sends the visitor
  return (
    // <details> gives us a collapsible panel on mobile without any JavaScript.
    // On large screens (lg) the panel is always open.
    <details className="group rounded-xl border border-gray-200 lg:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold lg:hidden">
        Filters and sorting
        <span className="text-accent-700 group-open:hidden">Show</span>
        <span className="hidden text-accent-700 group-open:inline">Hide</span>
      </summary>

      <form
        action={action}
        className="hidden space-y-4 px-4 pb-4 group-open:block lg:block lg:rounded-xl lg:border lg:border-gray-200 lg:p-4"
      >
        <label className="block text-sm font-medium">
          Sort by
          <select name="sort" defaultValue={filters.sort} className={fieldClass}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Make
          <select name="make" defaultValue={filters.make} className={fieldClass}>
            <option value="">Any make</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Body type
          <select name="body" defaultValue={filters.body} className={fieldClass}>
            <option value="">Any body type</option>
            {bodyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          {listingType === "rent" ? "Max price per day" : "Max price"}
          <select name="maxPrice" defaultValue={filters.maxPrice ?? ""} className={fieldClass}>
            <option value="">No limit</option>
            {priceOptions[listingType].map((price) => (
              <option key={price} value={price}>
                R {new Intl.NumberFormat("en-ZA").format(price)}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Transmission
          <select name="transmission" defaultValue={filters.transmission} className={fieldClass}>
            <option value="">Any transmission</option>
            {transmissions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Fuel type
          <select name="fuel" defaultValue={filters.fuel} className={fieldClass}>
            <option value="">Any fuel type</option>
            {fuelTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white hover:bg-accent-700"
        >
          Apply filters
        </button>

        <Link href={action} className="block text-center text-sm font-medium text-accent-700 hover:underline">
          Clear all filters
        </Link>
      </form>
    </details>
  );
}
