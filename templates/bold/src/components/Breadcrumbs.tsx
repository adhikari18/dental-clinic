import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { getBreadcrumbSchema } from "@/lib/structuredData";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** Inherits text color so it works on both the dark page header and light legal pages. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const full: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb" className="font-heading text-sm">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {full.map((item, idx) => {
            const last = idx === full.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="opacity-50">
                    /
                  </span>
                )}
                {last ? (
                  <span aria-current="page" className="font-bold">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="opacity-75 hover:underline hover:opacity-100">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
