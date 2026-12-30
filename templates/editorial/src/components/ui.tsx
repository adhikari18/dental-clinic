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
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${
        narrow ? "max-w-3xl" : "max-w-6xl"
      } ${className}`}
    >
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
    dark: "bg-primary text-white",
  };
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-20 sm:py-28 ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
        light ? "text-secondary-light" : "text-secondary-dark"
      }`}
    >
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
    <header className={`bg-surface-white ${compact ? "pb-7 pt-4 sm:pb-9" : "pb-14 pt-6 sm:pb-20"}`}>
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className={compact ? "mt-5 max-w-5xl space-y-3" : "mt-10 max-w-3xl space-y-5"}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={`font-heading font-semibold leading-[1.1] text-primary ${compact ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"}`}>
            {title}
          </h1>
          {intro && (
            <p className="text-lg leading-relaxed text-charcoal-muted sm:text-xl">
              {intro}
            </p>
          )}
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
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-heading text-3xl font-semibold leading-tight sm:text-5xl ${
          light ? "!text-white" : ""
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-surface-sand" : "text-charcoal-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-relaxed text-charcoal">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

