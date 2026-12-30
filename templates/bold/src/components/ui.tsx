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
    <div className={`mx-auto w-full px-4 sm:px-6 ${narrow ? "max-w-3xl" : "max-w-7xl"} ${className}`}>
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
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Lime tag label. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex w-fit items-center gap-2 rounded-md px-2.5 py-1 font-heading text-sm font-medium uppercase tracking-wide ${
        light ? "bg-secondary text-primary" : "bg-primary text-secondary"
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
    <div className="px-2 pt-2 sm:px-3 sm:pt-3">
      <header className={`relative isolate overflow-hidden rounded-[2rem] bg-primary text-white sm:rounded-[2.5rem] ${compact ? "pb-8 pt-5 sm:pb-10 sm:pt-6" : "pb-16 pt-8 sm:pb-24"}`}>
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
        />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className={compact ? "mt-5 max-w-6xl space-y-3" : "mt-12 max-w-4xl space-y-6"}>
            {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
            <h1 className={`font-heading font-bold leading-[1.02] !text-white ${compact ? "text-4xl sm:text-[3.4rem]" : "text-[2.6rem] sm:text-7xl"}`}>{title}</h1>
            {intro && <p className={`text-lg leading-relaxed text-white/75 sm:text-xl ${compact ? "max-w-4xl" : "max-w-2xl"}`}>{intro}</p>}
            {children && <div className="[&_.text-charcoal-muted]:text-white/70">{children}</div>}
          </div>
        </Container>
      </header>
    </div>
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
    <div className={`max-w-3xl space-y-5 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-heading text-4xl font-bold leading-[1.02] sm:text-6xl ${light ? "!text-white" : ""}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`max-w-2xl text-lg leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-charcoal-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-sm bg-secondary ring-2 ring-primary/80" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
