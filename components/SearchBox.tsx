"use client";

import { useState } from "react";
import { listingPaths, makes, priceOptions, type ListingType } from "@/lib/cars";

type Mode = ListingType;

export default function SearchBox() {
  const [mode, setMode] = useState<Mode>("sale");

  // A plain GET form: submitting goes to /cars-for-sale?make=Toyota&maxPrice=300000
  const action = listingPaths[mode];

  const tabClass = (tab: Mode) =>
    `flex-1 py-3 text-sm font-semibold ${
      mode === tab
        ? "border-b-2 border-accent-600 text-accent-700"
        : "text-gray-500"
    }`;

  const fieldClass =
    "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-base";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-lg shadow-accent-100">
      <div className="flex border-b border-gray-200">
        <button type="button" onClick={() => setMode("sale")} className={tabClass("sale")}>
          Buy a car
        </button>
        <button type="button" onClick={() => setMode("rent")} className={tabClass("rent")}>
          Rent a car
        </button>
      </div>

      <form action={action} className="grid gap-4 p-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label className="text-sm font-medium">
          Make
          <select name="make" className={fieldClass} defaultValue="">
            <option value="">Any make</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          {mode === "sale" ? "Max price" : "Max price per day"}
          <select name="maxPrice" className={fieldClass} defaultValue="">
            <option value="">No limit</option>
            {priceOptions[mode].map((price) => (
              <option key={price} value={price}>
                R {new Intl.NumberFormat("en-ZA").format(price)}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="rounded-lg bg-accent-600 px-8 py-3 font-semibold text-white hover:bg-accent-700"
        >
          Search cars
        </button>
      </form>
    </div>
  );
}
