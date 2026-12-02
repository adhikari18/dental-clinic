"use client";

import Link from "next/link";
import { trackConversionEvent, ConversionEventName } from "@/lib/analytics";
import type { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost-light" | "sunny";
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
    "inline-flex items-center justify-center gap-2 rounded-full font-heading font-bold transition-all duration-200 hover:-translate-y-0.5";
  const sizes = {
    md: "min-h-[48px] px-6 text-[15px]",
    lg: "min-h-[56px] px-8 text-base",
  }[size];
  const variants = {
    primary: "bg-primary text-white shadow-card hover:bg-primary-dark",
    sunny: "bg-secondary text-primary-dark shadow-card hover:bg-secondary-light",
    outline: "border-2 border-primary/25 bg-white text-primary hover:border-primary",
    light: "bg-white text-primary-dark shadow-card hover:bg-secondary-subtle",
    "ghost-light": "border-2 border-white/50 text-white hover:border-white hover:bg-white/10",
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
