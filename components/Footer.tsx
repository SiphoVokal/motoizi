import Link from "next/link";
import Image from "next/image";

const columns = [
  {
    title: "Buy and rent",
    links: [
      { href: "/cars-for-sale", label: "Cars for sale" },
      { href: "/cars-for-rent", label: "Cars for rent" },
    ],
  },
  {
    title: "Sell and rent out",
    links: [
      { href: "/dashboard", label: "List your car" },
      { href: "/dashboard", label: "Manage your listings" },
    ],
  },
  {
    title: "Motoizi",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-extrabold text-accent-700">
            <Image
              src="/headLogo.png"
              alt="Motoizi Logo"
              width={110}
              height={60}
              priority
           />
          </Link>
          <p className="mt-2 text-sm text-gray-600">
            Buy, sell and rent cars across South Africa, straight from the owner.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-semibold">{column.title}</h2>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-600 hover:text-accent-700">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Motoizi. All rights reserved.
      </p>
    </footer>
  );
}
