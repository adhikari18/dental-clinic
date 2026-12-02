import Link from "next/link";
import { allOfferedServices } from "@/content/services";

/**
 * CSS-only scrolling ribbon of services. The visible list is real links for
 * keyboard/screen-reader users; the duplicate used for the seamless loop is hidden.
 * Animation is disabled for prefers-reduced-motion (see globals.css).
 */
export function ServiceTicker() {
  const items = allOfferedServices;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((s) => (
        <li key={s.slug} className="flex items-center gap-8">
          {hidden ? (
            <span className="font-heading text-2xl font-bold text-primary sm:text-3xl">{s.shortTitle}</span>
          ) : (
            <Link href={`/services/${s.slug}`} className="font-heading text-2xl font-bold text-primary hover:underline sm:text-3xl">
              {s.shortTitle}
            </Link>
          )}
          <span aria-hidden="true" className="text-2xl text-primary/40">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <nav aria-label="All services" className="mt-2 overflow-hidden bg-secondary py-5 sm:mt-3">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </nav>
  );
}
