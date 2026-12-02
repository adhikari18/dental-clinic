import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DentalServiceData } from "@/content/types";
import { ServiceIcon } from "./ServiceIcon";

const palettes = [
  "bg-sky-subtle text-primary",
  "bg-secondary-subtle text-secondary-dark",
  "bg-mint-subtle text-mint-dark",
  "bg-coral-subtle text-coral-dark",
];

/** Friendly rounded card with a colored icon bubble. */
export function ServiceCard({
  service,
  index = 0,
}: {
  service: DentalServiceData;
  index?: number;
}) {
  return (
    <li>
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-surface-sand bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-editorial"
      >
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${palettes[index % palettes.length]}`}
        >
          <ServiceIcon name={service.iconName} className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-heading text-xl font-extrabold text-primary-dark">{service.shortTitle}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-charcoal-muted">{service.heroTagline}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-extrabold text-primary">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}
