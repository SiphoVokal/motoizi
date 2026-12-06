import type { Car } from "@/lib/cars";
import { formatPhone, toInternationalPhone, toWhatsAppLink } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export default function ContactSeller({ car }: { car: Car }) {
  const isRental = car.listingType === "rent";
  const who = isRental ? "owner" : "seller";
  const name = `${car.year} ${car.make} ${car.model}`;

  const message = `Hi ${car.sellerName}, I'm interested in your ${name} on Motoizi: ${siteUrl}/cars/${car.slug}`;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-sm text-gray-500">Listed by</p>
      <p className="text-lg font-semibold">{car.sellerName}</p>

      <a
        href={`tel:${toInternationalPhone(car.sellerPhone)}`}
        className="mt-4 block rounded-full bg-accent-600 px-6 py-3 text-center font-semibold text-white hover:bg-accent-700"
      >
        Call {formatPhone(car.sellerPhone)}
      </a>

      <a
        href={toWhatsAppLink(car.sellerPhone, message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 block rounded-full border border-accent-600 px-6 py-3 text-center font-semibold text-accent-700 hover:bg-accent-50"
      >
        WhatsApp the {who}
      </a>

      <p className="mt-4 text-xs text-gray-500">
        {isRental
          ? "Inspect the car and read the rental agreement before you pay."
          : "Never pay a deposit before you have seen the car and checked the papers."}
      </p>
    </div>
  );
}
