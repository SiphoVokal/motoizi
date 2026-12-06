import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">We could not find that page</h1>
      <p className="mt-3 text-gray-600">
        The car may have been sold or removed, or the link may be wrong.
      </p>
      <Link
        href="/cars-for-sale"
        className="mt-6 inline-block rounded-full bg-accent-600 px-8 py-3 font-semibold text-white hover:bg-accent-700"
      >
        Browse cars for sale
      </Link>
    </div>
  );
}
