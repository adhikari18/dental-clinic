"use client";

import Link from "next/link";
import { trackConversionEvent, ConversionEventName } from "@/lib/analytics";
import type { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost-light" | "brass";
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
    "inline-flex items-center justify-center gap-2 rounded-sm font-body font-medium uppercase tracking-[0.16em] transition-colors duration-300";
  const sizes = {
    md: "min-h-[48px] px-6 text-[13px]",
    lg: "min-h-[56px] px-9 text-[14px]",
  }[size];
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    brass: "bg-secondary text-primary-dark hover:bg-secondary-light",
    outline: "border border-primary/40 text-primary hover:border-primary hover:bg-primary hover:text-white",
    light: "bg-surface-soft text-primary hover:bg-white",
    "ghost-light": "border border-white/50 text-white hover:border-white hover:bg-white/10",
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
