import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DentalServiceData } from "@/content/types";

/** Quiet, editorial list item with a serif title and hairline rule. */
export function ServiceCard({ service, index }: { service: DentalServiceData; index?: number }) {
  return (
    <li className="border-b border-surface-sand">
      <Link href={`/services/${service.slug}`} className="group flex items-start gap-6 py-7">
        {index !== undefined && (
          <span className="w-8 shrink-0 pt-1.5 font-heading text-sm italic text-secondary-dark">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className="flex-1">
          <span className="block font-heading text-2xl text-primary transition-colors group-hover:text-secondary-dark">
            {service.shortTitle}
          </span>
          <span className="mt-2 block text-[15px] leading-relaxed text-charcoal-muted">{service.heroTagline}</span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="mt-2 h-5 w-5 shrink-0 text-secondary transition-transform group-hover:translate-x-1"
        />
      </Link>
    </li>
  );
}
