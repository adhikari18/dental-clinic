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
      <nav aria-label="Breadcrumb" className="text-[13px] uppercase tracking-[0.18em]">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-charcoal-muted">
          {full.map((item, idx) => {
            const last = idx === full.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-secondary" />}
                {last ? (
                  <span aria-current="page" className="text-primary">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:text-primary">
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
