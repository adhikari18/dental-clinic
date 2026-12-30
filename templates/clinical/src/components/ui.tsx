import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-3xl" : "max-w-7xl"} ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  tone = "soft",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: "soft" | "white" | "sand" | "dark";
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const tones = {
    soft: "bg-surface-soft",
    white: "bg-surface-white",
    sand: "bg-surface-sandLight",
    dark: "bg-primary-dark text-white",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Uppercase label with a short accent bar. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] ${
        light ? "text-secondary-light" : "text-secondary-dark"
      }`}
    >
      <span aria-hidden="true" className="h-0.5 w-8 rounded bg-secondary" />
      {children}
    </p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
  compact = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs: BreadcrumbItem[];
  /** Shorter header for pages people come to use, so the tool itself starts higher up. */
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={`relative isolate overflow-hidden border-b border-surface-sand bg-gradient-to-b from-secondary-subtle to-white ${compact ? "pb-7 pt-4 sm:pb-8" : "pb-14 pt-6 sm:pb-20"}`}>
      <div aria-hidden="true" className="dot-grid absolute inset-y-0 right-0 -z-10 hidden w-1/2 [mask-image:linear-gradient(to_left,black,transparent)] md:block" />
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className={compact ? "mt-5 max-w-5xl space-y-3" : "mt-10 max-w-3xl space-y-5"}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={`font-heading font-extrabold leading-[1.1] text-primary ${compact ? "text-3xl sm:text-[2.6rem]" : "text-4xl sm:text-[3.4rem]"}`}>{title}</h1>
          {intro && <p className="text-lg leading-relaxed text-charcoal-muted sm:text-xl">{intro}</p>}
          {children}
        </div>
      </Container>
    </header>
  );
}

export function SectionTitle({
  id,
  eyebrow,
  title,
  intro,
  light = false,
  center = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl space-y-4 ${center ? "mx-auto text-center [&>p:first-child]:justify-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-heading text-3xl font-extrabold leading-tight sm:text-[2.75rem] ${light ? "!text-white" : ""}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-lg leading-relaxed ${light ? "text-white/80" : "text-charcoal-muted"}`}>{intro}</p>
      )}
    </div>
  );
}

export function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-relaxed text-charcoal">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-[0.3em] h-5 w-5 shrink-0 fill-secondary">
            <path d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.3 14.3L4.6 10.2l1.4-1.4 2.7 2.7 5.3-5.3 1.4 1.4-6.7 6.7z" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
