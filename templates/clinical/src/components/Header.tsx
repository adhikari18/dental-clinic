"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Clock, Mail, CalendarCheck } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { serviceCategories, getServicesByCategory } from "@/content/services";
import { trackConversionEvent } from "@/lib/analytics";

interface NavLink {
  href: string;
  label: string;
}

const linksBefore: NavLink[] = [
  { href: "/about", label: "About" },
  { href: "/new-patients", label: "New Patients" },
];
const linksAfter: NavLink[] = [
  { href: "/insurance-financing", label: "Insurance" },
  { href: "/blog", label: "Learn" },
  { href: "/contact", label: "Contact" },
];

/** `patientLinks` is empty until a patient tool or aftercare guide is published. */
export function Header({ patientLinks }: { patientLinks: NavLink[] }) {
  const links = [...linksBefore, ...patientLinks, ...linksAfter];
  // The extra links need more room, so the full menu starts at a wider screen.
  const roomy = patientLinks.length === 0;
  const menuFrom = roomy ? "gap-7 lg:flex" : "gap-5 xl:flex";
  const hiddenFrom = roomy ? "lg:hidden" : "xl:hidden";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setServicesOpen(false);
    }
    if (servicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const navLink = (href: string) =>
    `relative whitespace-nowrap py-6 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded ${
      active(href) ? "text-primary after:bg-secondary" : "text-charcoal hover:text-primary after:bg-transparent"
    }`;

  return (
    <header className="sticky top-0 z-50 shadow-[0_1px_0_#E2E8F0]">
      {/* Info bar */}
      <div className="hidden bg-primary-dark text-[13px] text-white/85 md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
            {clinicConfig.hours
              .filter((h) => !h.isClosed)
              .map((h) => `${h.days} ${h.hours}`)
              .join("  ·  ")}
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${clinicConfig.contact.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
              {clinicConfig.contact.email}
            </a>
            <a
              href={clinicConfig.contact.phoneHref}
              onClick={() => trackConversionEvent("call_click", { ui_location: "info_bar" })}
              className="flex items-center gap-2 font-semibold text-white hover:underline"
            >
              <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
              {clinicConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
              <svg viewBox="0 0 32 32" className="h-6 w-6">
                <path
                  d="M16 7.5c-2.8 0-4.2.9-5.6.9v5.8c0 4.8 2.3 9.6 3.7 9.6s.9-4.8 1.9-4.8.9 4.8 1.9 4.8 3.7-4.8 3.7-9.6V8.4c-1.4 0-2.8-.9-5.6-.9z"
                  fill="#fff"
                />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-lg font-extrabold leading-tight tracking-tight text-primary text-balance">
                {clinicConfig.name}
              </span>
              <span className={`hidden text-xs text-charcoal-subtle min-[360px]:block ${roomy ? "" : "xl:hidden"}`}>{clinicConfig.tagline}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className={`hidden items-center ${menuFrom}`}>
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <div className="flex items-center">
                <Link href="/services" onClick={() => setServicesOpen(false)} className={navLink("/services")}>
                  Services
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setServicesOpen((prev) => !prev);
                  }}
                  aria-expanded={servicesOpen}
                  aria-label="Toggle services menu"
                  className="ml-1 inline-flex items-center py-6 text-charcoal hover:text-primary"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {servicesOpen && (
                <div className="absolute left-0 top-full w-[760px] -translate-x-1/4">
                  <div className="grid grid-cols-4 gap-6 rounded-b-xl border border-t-0 border-surface-sand bg-white p-6 shadow-editorial">
                    {serviceCategories.map((cat) => (
                      <div key={cat.slug}>
                        <p className="mb-3 border-b border-surface-sand pb-2 text-xs font-semibold uppercase tracking-wider text-secondary-dark">
                          {cat.title}
                        </p>
                        <ul className="space-y-1.5">
                          {getServicesByCategory(cat.slug).map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="text-sm text-charcoal hover:text-primary hover:underline"
                              >
                                {s.shortTitle}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {links.map((l) => (
              <Link key={l.href} href={l.href} className={navLink(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={clinicConfig.contact.phoneHref}
              onClick={() => trackConversionEvent("call_click", { ui_location: "header" })}
              className={`hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-surface-sand px-4 font-heading text-[15px] font-bold text-primary hover:border-primary ${roomy ? "xl:inline-flex" : ""}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call
            </a>
            <Link
              href="/book-appointment"
              onClick={() => trackConversionEvent("appointment_button_click", { ui_location: "header" })}
              className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 font-heading text-[15px] font-bold text-white hover:bg-primary-light sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-surface-sand text-primary ${hiddenFrom}`}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={`fixed inset-x-0 bottom-0 top-[72px] md:top-[112px] overflow-y-auto bg-white px-5 pb-32 pt-4 ${hiddenFrom}`}
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-surface-sand">
            {[{ href: "/services", label: "Services" }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-4 font-heading text-xl font-bold text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "mobile_menu" })}
            className="mt-6 flex items-center gap-2 text-lg font-semibold text-primary"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {clinicConfig.contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
