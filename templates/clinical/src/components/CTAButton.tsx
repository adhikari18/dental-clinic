"use client";

import Link from "next/link";
import { trackConversionEvent, ConversionEventName } from "@/lib/analytics";
import type { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost-light" | "accent";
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
    "inline-flex items-center justify-center gap-2 rounded-lg font-heading font-bold transition-colors duration-200";
  const sizes = {
    md: "min-h-[48px] px-5 text-[15px]",
    lg: "min-h-[56px] px-7 text-base",
  }[size];
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-light",
    accent: "bg-secondary-dark text-white hover:bg-primary",
    outline: "border border-surface-sand bg-white text-primary shadow-sm hover:border-primary",
    light: "bg-white text-primary hover:bg-secondary-subtle",
    "ghost-light": "border border-white/40 text-white hover:border-white hover:bg-white/10",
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
