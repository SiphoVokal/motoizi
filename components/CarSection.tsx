import Link from "next/link";
import type { Car } from "@/lib/cars";
import CarCard from "./CarCard";

type Props = {
  title: string;
  viewAllHref: string;
  viewAllLabel: string;
  cars: Car[];
};

// A heading, a "view all" link and a responsive grid of car cards.
export default function CarSection({ title, viewAllHref, viewAllLabel, cars }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link href={viewAllHref} className="text-sm font-semibold text-accent-700 hover:underline">
          {viewAllLabel}
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}
