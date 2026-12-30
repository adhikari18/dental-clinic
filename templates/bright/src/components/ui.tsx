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
      className={`py-16 sm:py-24 ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}

/** Pill-shaped label above headings. */
export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-heading text-sm font-bold ${
        light ? "bg-white/15 text-white" : "bg-secondary-subtle text-secondary-dark"
      }`}
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-secondary" />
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
    <header className={`relative isolate overflow-hidden bg-sky-subtle ${compact ? "pb-7 pt-4 sm:pb-9" : "pb-16 pt-6 sm:pb-20"}`}>
      <div
        aria-hidden="true"
        className="blob absolute -right-24 -top-24 -z-10 h-80 w-80 bg-secondary-light/70 sm:h-[26rem] sm:w-[26rem]"
      />
      <div
        aria-hidden="true"
        className="blob-alt absolute -bottom-20 right-1/4 -z-10 hidden h-48 w-48 bg-mint-subtle sm:block"
      />
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className={compact ? "mt-5 max-w-5xl space-y-3" : "mt-10 max-w-3xl space-y-5"}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={`font-heading font-extrabold leading-[1.1] text-primary-dark ${compact ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"}`}>
            {title}
          </h1>
          {intro && (
            <p className="text-lg leading-relaxed text-charcoal-muted sm:text-xl">{intro}</p>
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
    <div className={`max-w-2xl space-y-4 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-heading text-3xl font-extrabold leading-tight sm:text-5xl ${
          light ? "!text-white" : ""
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-white/85" : "text-charcoal-muted"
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
            className="mt-[0.35em] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-subtle text-[11px] font-bold text-mint-dark"
          >
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
