import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CarSection from "@/components/CarSection";
import ContactSeller from "@/components/ContactSeller";
import ImageGallery from "@/components/ImageGallery";
import { allCars, getBodyTypeLabel, getCarBySlug, getSimilarCars, type Car } from "@/lib/cars";
import { formatMileage, formatPrice } from "@/lib/format";
import { siteName, siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

// Build every car page ahead of time so they load fast and are easy for Google to read
export function generateStaticParams() {
  return allCars.map((car) => ({ slug: car.slug }));
}

function getName(car: Car): string {
  return `${car.year} ${car.make} ${car.model}`;
}

function getPriceText(car: Car): string {
  return car.listingType === "rent" ? `${formatPrice(car.price)} per day` : formatPrice(car.price);
}

// Use the owner's description, or write a simple one if they left it empty
function getDescription(car: Car): string {
  if (car.description) return car.description;

  return `${getName(car)} with ${formatMileage(car.mileage)} on the clock. It has a ${car.transmission.toLowerCase()} gearbox and runs on ${car.fuel.toLowerCase()}. Located in ${car.location}.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);

  if (!car) return { title: "Car not found" };

  const purpose = car.listingType === "rent" ? "for rent" : "for sale";
  const city = car.location.split(",")[0];
  const title = `${getName(car)} ${purpose} in ${city}`;
  const description = `${getName(car)} ${purpose} in ${car.location}. ${getPriceText(car)}, ${formatMileage(car.mileage)}, ${car.transmission}, ${car.fuel}.`;

  return {
    title,
    description,
    alternates: { canonical: `/cars/${car.slug}` },
    openGraph: {
      title,
      description,
      siteName,
      locale: "en_ZA",
      images: car.images.slice(0, 1),
    },
  };
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params;
  const car = getCarBySlug(slug);

  if (!car) notFound();

  const name = getName(car);
  const isRental = car.listingType === "rent";
  const listPath = isRental ? "/cars-for-rent" : "/cars-for-sale";

  const specs = [
    { label: "Year", value: String(car.year) },
    { label: "Mileage", value: formatMileage(car.mileage) },
    { label: "Body type", value: getBodyTypeLabel(car.bodyType) },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel type", value: car.fuel },
    { label: "Colour", value: car.color },
    { label: "Location", value: car.location },
  ];

  // Structured data: lets Google show the price and details in search results
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Car",
    name,
    brand: { "@type": "Brand", name: car.make },
    model: car.model,
    vehicleModelDate: String(car.year),
    bodyType: getBodyTypeLabel(car.bodyType),
    fuelType: car.fuel,
    vehicleTransmission: car.transmission,
    color: car.color,
    mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage, unitCode: "KMT" },
    image: car.images,
    url: `${siteUrl}/cars/${car.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "ZAR",
      price: car.price,
      availability: "https://schema.org/InStock",
      ...(isRental && {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: car.price,
          priceCurrency: "ZAR",
          unitText: "DAY",
        },
      }),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
          <Link href="/" className="hover:text-accent-700">Home</Link>
          {" / "}
          <Link href={listPath} className="hover:text-accent-700">
            {isRental ? "Cars for rent" : "Cars for sale"}
          </Link>
          {" / "}
          <Link href={`${listPath}?make=${encodeURIComponent(car.make)}`} className="hover:text-accent-700">
            {car.make}
          </Link>
        </nav>

        {/* Title and price */}
        <header className="mt-4">
          <h1 className="text-2xl font-extrabold md:text-3xl">{name}</h1>
          <p className="mt-1 text-gray-600">{car.location}</p>
          <p className="mt-3 text-3xl font-extrabold text-accent-700">
            {formatPrice(car.price)}
            {isRental && <span className="text-base font-medium text-gray-500"> / day</span>}
          </p>
        </header>

        {/* Mobile: gallery, contact, details stacked. Desktop: contact card sits on the right. */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="lg:col-start-1">
            <ImageGallery images={car.images} name={name} />
          </div>

          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-24">
              <ContactSeller car={car} />
            </div>
          </aside>

          <div className="lg:col-start-1">
            <h2 className="text-xl font-bold">Details</h2>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-sm text-gray-500">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-8 text-xl font-bold">About this car</h2>
            <p className="mt-3 max-w-prose text-gray-700">{getDescription(car)}</p>
          </div>
        </div>
      </div>

      <CarSection
        title={isRental ? "Similar cars to rent" : "Similar cars for sale"}
        viewAllHref={listPath}
        viewAllLabel="View all"
        cars={getSimilarCars(car)}
      />
    </>
  );
}
