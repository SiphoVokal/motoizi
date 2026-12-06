import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import CarSection from "@/components/CarSection";
import { bodyTypes, carsForRent, carsForSale } from "@/lib/cars";
import { siteName, siteUrl } from "@/lib/site";

const steps = [
  {
    title: "Create your free account",
    text: "Sign up with your email. It takes less than a minute.",
  },
  {
    title: "Add your car",
    text: "Upload photos, set your price and choose to sell it, rent it out, or both.",
  },
  {
    title: "Talk to buyers and renters",
    text: "Get enquiries straight from interested people and manage everything from your dashboard.",
  },
];

// Structured data helps Google understand the site and show a search box in results.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/cars-for-sale?make={make}`,
    "query-input": "required name=make",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-4 pt-10 md:pt-16">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">
          Buy, sell and rent cars straight from the owner
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-600">
          Find your next car anywhere in South Africa, or list your own in minutes.
        </p>

        <div className="mt-8 max-w-4xl">
          <SearchBox />
        </div>
      </section>

      {/* Browse by body type */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <h2 className="text-2xl font-bold">Browse by body type</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {bodyTypes.map((type) => (
            <li key={type.value}>
              <Link
                href={`/cars-for-sale?body=${type.value}`}
                className="block rounded-full border border-gray-300 px-5 py-2 text-sm font-medium hover:border-accent-600 hover:text-accent-700"
              >
                {type.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CarSection
        title="Latest cars for sale"
        viewAllHref="/cars-for-sale"
        viewAllLabel="View all cars for sale"
        cars={carsForSale}
      />

      <CarSection
        title="Cars available to rent"
        viewAllHref="/cars-for-rent"
        viewAllLabel="View all cars for rent"
        cars={carsForRent}
      />

      {/* Call to action for owners */}
      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="rounded-3xl bg-accent-700 px-6 py-10 text-white md:px-12 md:py-14">
          <h2 className="max-w-xl text-3xl font-extrabold">
            Got a car to sell or rent out?
          </h2>
          <p className="mt-3 max-w-xl text-accent-100">
            List it on Motoizi and reach people looking for a car right now.
          </p>

          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-bold text-accent-700">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-accent-100">{step.text}</p>
              </li>
            ))}
          </ol>

          <Link
            href="/dashboard"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-accent-700 hover:bg-accent-50"
          >
            List your car
          </Link>
        </div>
      </section>

      {/* Plain text section: good for SEO and for first-time visitors */}
      <section className="mx-auto mt-16 max-w-3xl px-4">
        <h2 className="text-2xl font-bold">Why use Motoizi?</h2>
        <p className="mt-3 text-gray-600">
          Motoizi connects car owners with buyers and renters across South Africa. Owners
          list their own cars, set their own prices and deal with people directly. Buyers
          and renters can search by make, price and location to find the right car without
          the dealership runaround.
        </p>
      </section>
    </>
  );
}
