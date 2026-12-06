import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/cars";
import { formatMileage, formatPrice } from "@/lib/format";
import CarPlaceholder from "./CarPlaceholder";

export default function CarCard({ car }: { car: Car }) {
  const isRental = car.listingType === "rent";
  const name = `${car.year} ${car.make} ${car.model}`;

  return (
    <Link
      href={`/cars/${car.slug}`}
      className="block overflow-hidden rounded-xl border border-gray-200 bg-white hover:border-accent-500"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center bg-accent-50 text-accent-500">
        {car.images[0] ? (
          <Image
            src={car.images[0]}
            alt={name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <CarPlaceholder />
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>

        <p className="mt-1 text-lg font-bold text-accent-700">
          {formatPrice(car.price)}
          {isRental && <span className="text-sm font-medium text-gray-500"> / day</span>}
        </p>

        <p className="mt-2 text-sm text-gray-600">
          {formatMileage(car.mileage)} · {car.transmission} · {car.fuel}
        </p>
        <p className="mt-1 text-sm text-gray-500">{car.location}</p>
      </div>
    </Link>
  );
}
