import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-charcoal-muted">
          {full.map((item, idx) => {
            const last = idx === full.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-charcoal-subtle" aria-hidden="true" />}
                {last ? (
                  <span aria-current="page" className="font-medium text-primary">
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
