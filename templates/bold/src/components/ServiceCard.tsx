import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DentalServiceData } from "@/content/types";
import { ServiceIcon } from "./ServiceIcon";

/** Bento tile. `featured` renders the large dark variant. */
export function ServiceCard({
  service,
  featured = false,
  className = "",
}: {
  service: DentalServiceData;
  index?: number;
  featured?: boolean;
  className?: string;
}) {
  return (
    <li className={className}>
      <Link
        href={`/services/${service.slug}`}
        className={`group flex h-full flex-col rounded-[1.75rem] p-7 transition-colors ${
          featured
            ? "bg-primary text-white hover:bg-primary-light"
            : "border border-surface-sand bg-white hover:border-primary"
        }`}
      >
        <span className="flex items-start justify-between gap-4">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              featured ? "bg-secondary text-primary" : "bg-surface-sandLight text-primary"
            }`}
          >
            <ServiceIcon name={service.iconName} className="h-6 w-6" />
          </span>
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all group-hover:rotate-45 ${
              featured ? "bg-white/10 text-secondary" : "bg-surface-sandLight text-primary group-hover:bg-secondary"
            }`}
          >
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
        <span className={`mt-auto pt-10 font-heading font-bold leading-tight ${featured ? "text-4xl text-white sm:text-5xl" : "text-2xl text-primary"}`}>
          {service.shortTitle}
        </span>
        <span className={`mt-3 text-[15px] leading-relaxed ${featured ? "max-w-md text-lg text-white/75" : "text-charcoal-muted"}`}>
          {service.heroTagline}
        </span>
      </Link>
    </li>
  );
}
