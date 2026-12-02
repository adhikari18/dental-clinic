import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { getBreadcrumbSchema } from "@/lib/structuredData";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const full: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-white/80 px-4 py-2 text-charcoal-muted shadow-sm">
          {full.map((item, idx) => {
            const last = idx === full.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-primary/40">
                    ›
                  </span>
                )}
                {last ? (
                  <span aria-current="page" className="font-semibold text-primary">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:text-primary hover:underline">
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
