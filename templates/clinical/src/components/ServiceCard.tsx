import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DentalServiceData } from "@/content/types";
import { ServiceIcon } from "./ServiceIcon";

/** Crisp clinical card: icon tile, title, tagline, arrow link. */
export function ServiceCard({ service }: { service: DentalServiceData; index?: number }) {
  return (
    <li>
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full gap-5 rounded-xl border border-surface-sand bg-white p-6 shadow-card transition-all hover:border-secondary hover:shadow-editorial"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary-subtle text-secondary-dark transition-colors group-hover:bg-primary group-hover:text-white">
          <ServiceIcon name={service.iconName} className="h-6 w-6" />
        </span>
        <span className="flex flex-1 flex-col">
          <span className="font-heading text-lg font-bold text-primary">{service.shortTitle}</span>
          <span className="mt-1.5 flex-1 text-[15px] leading-relaxed text-charcoal-muted">{service.heroTagline}</span>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-dark">
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  );
}
