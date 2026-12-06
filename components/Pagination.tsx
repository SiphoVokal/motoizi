import Link from "next/link";
import { filtersToQuery, type Filters } from "@/lib/search";

type Props = {
  basePath: string; // e.g. "/cars-for-sale"
  filters: Filters;
  current: number;
  totalPages: number;
};

export default function Pagination({ basePath, filters, current, totalPages }: Props) {
  // Nothing to show if everything fits on one page
  if (totalPages <= 1) return null;

  const linkClass = "rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:border-accent-600";

  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-between">
      {current > 1 ? (
        <Link href={`${basePath}${filtersToQuery(filters, current - 1)}`} className={linkClass} rel="prev">
          Previous
        </Link>
      ) : (
        <span />
      )}

      <p className="text-sm text-gray-600">
        Page {current} of {totalPages}
      </p>

      {current < totalPages ? (
        <Link href={`${basePath}${filtersToQuery(filters, current + 1)}`} className={linkClass} rel="next">
          Next
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
