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
    <div className={`mx-auto w-full px-6 sm:px-10 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}>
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
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-32 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Small-caps brass label. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-[13px] font-medium uppercase tracking-[0.28em] ${
        light ? "text-secondary-light" : "text-secondary-dark"
      }`}
    >
      {children}
    </p>
  );
}

/** Thin brass ornament: line · diamond · line */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-10 bg-secondary" />
      <span className="h-1.5 w-1.5 rotate-45 bg-secondary" />
      <span className="h-px w-10 bg-secondary" />
    </span>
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
    <header className={`border-b border-surface-sand bg-surface-sandLight text-center ${compact ? "pb-8 pt-5 sm:pb-10" : "pb-16 pt-8 sm:pb-24"}`}>
      <Container>
        <div className="flex justify-center">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className={`mx-auto [&>div]:justify-center ${compact ? "mt-5 max-w-5xl space-y-3" : "mt-12 max-w-3xl space-y-6"}`}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={`font-heading leading-[1.1] text-primary ${compact ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"}`}>{title}</h1>
          <Ornament className="justify-center" />
          {intro && <p className={`mx-auto text-lg leading-relaxed text-charcoal-muted sm:text-xl ${compact ? "max-w-4xl" : "max-w-2xl"}`}>{intro}</p>}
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
    <div className={`max-w-2xl space-y-5 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`font-heading text-3xl leading-[1.15] sm:text-5xl ${light ? "!text-white" : ""}`}>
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
        <li key={item} className="flex gap-4">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-secondary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
