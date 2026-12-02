"use client";

import Link from "next/link";
import { trackConversionEvent, ConversionEventName } from "@/lib/analytics";
import type { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost-light" | "lime" | "ink" | "ink-outline";
  size?: "md" | "lg";
  uiLocation: string;
  eventName?: ConversionEventName;
  className?: string;
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  uiLocation,
  eventName = "appointment_button_click",
  className = "",
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-heading font-bold transition-all duration-200 active:scale-[0.98]";
  const sizes = {
    md: "min-h-[48px] px-6 text-[15px]",
    lg: "min-h-[58px] px-8 text-base",
  }[size];
  // "primary" uses lime so it stands out on both the dark headers and light sections.
  const variants = {
    primary: "bg-secondary text-primary ring-2 ring-primary hover:bg-secondary-light",
    lime: "bg-secondary text-primary hover:bg-secondary-light",
    outline: "border-2 border-primary/15 bg-white text-primary hover:border-primary",
    light: "bg-white text-primary hover:bg-secondary-light",
    "ghost-light": "border-2 border-white/30 text-white hover:border-white hover:bg-white/10",
    ink: "bg-primary text-white hover:bg-primary-light",
    "ink-outline": "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  }[variant];
  const cls = `${base} ${sizes} ${variants} ${className}`;
  const onClick = () => trackConversionEvent(eventName, { ui_location: uiLocation });

  if (href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={cls}>
      {children}
    </Link>
  );
}
