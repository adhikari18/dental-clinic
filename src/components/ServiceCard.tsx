import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DentalServiceData } from "@/content/types";

/** Editorial list row for a service — replaces the old boxed card grid. */
export function ServiceRow({
  service,
  index,
}: {
  service: DentalServiceData;
  index?: number;
}) {
  return (
    <li className="border-b border-surface-sand first:border-t">
      <Link
        href={`/services/${service.slug}`}
        className="group grid items-baseline gap-2 py-7 sm:grid-cols-12 sm:gap-8"
      >
        <span className="hidden font-heading text-sm text-secondary-dark sm:col-span-1 sm:block">
          {index !== undefined ? String(index + 1).padStart(2, "0") : ""}
        </span>
        <h3 className="font-heading text-2xl font-medium text-primary sm:col-span-4 sm:text-3xl">
          {service.shortTitle}
        </h3>
        <p className="text-base leading-relaxed text-charcoal-muted sm:col-span-6">
          {service.heroTagline}
        </p>
        <ArrowUpRight
          aria-hidden="true"
          className="hidden h-6 w-6 justify-self-end text-secondary-dark transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:col-span-1 sm:block"
        />
      </Link>
    </li>
  );
}
