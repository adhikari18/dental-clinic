"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, MapPin, Clock, HeartHandshake } from "lucide-react";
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

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6">
          <path
            d="M16 7.5c-2.8 0-4.2.9-5.6.9v5.8c0 4.8 2.3 9.6 3.7 9.6s.9-4.8 1.9-4.8.9 4.8 1.9 4.8 3.7-4.8 3.7-9.6V8.4c-1.4 0-2.8-.9-5.6-.9z"
            fill="#1E5AA8"
          />
        </svg>
      </span>
      <span className="font-heading text-[17px] font-extrabold leading-tight min-[360px]:text-xl min-[360px]:leading-tight tracking-tight text-primary-dark text-balance">
        {clinicConfig.name}
      </span>
    </Link>
  );
}

/** `patientLinks` is empty until a patient tool or aftercare guide is published. */
export function Header({ patientLinks }: { patientLinks: NavLink[] }) {
  const links = [...linksBefore, ...patientLinks, ...linksAfter];
  // The extra links need more room, so the full menu starts at a wider screen.
  const roomy = patientLinks.length === 0;
  const menuFrom = roomy ? "gap-1 lg:flex" : "gap-0.5 xl:flex";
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
    `whitespace-nowrap rounded-full py-2 ${roomy ? "px-4" : "px-3"} text-[15px] font-semibold transition-colors ${
      active(href) ? "bg-sky-subtle text-primary" : "text-charcoal hover:bg-sky-subtle hover:text-primary"
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-primary-dark text-sm text-white md:block">
        <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
            <span>{clinicConfig.address.fullFormatted}</span>
          </p>
          <div className="flex items-center gap-6">
            {patientLinks.filter((l) => l.href === "/aftercare").map((l) => (
              <Link key={l.href} href={l.href} className="hidden items-center gap-2 font-bold hover:underline xl:flex">
                <HeartHandshake className="h-4 w-4 text-secondary" aria-hidden="true" />
                Aftercare guides
              </Link>
            ))}
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
              <span>
                {clinicConfig.hours[0].days}: {clinicConfig.hours[0].hours}
              </span>
            </p>
            <a
              href={clinicConfig.contact.phoneHref}
              onClick={() => trackConversionEvent("call_click", { ui_location: "utility_bar" })}
              className="flex items-center gap-2 font-bold hover:underline"
            >
              <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
              {clinicConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-surface-sand bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo />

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
                  className="-ml-2 inline-flex h-9 w-8 items-center justify-center rounded-full text-charcoal hover:text-primary"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-6 rounded-3xl border border-surface-sand bg-white p-7 shadow-editorial">
                    {serviceCategories.map((cat) => (
                      <div key={cat.slug}>
                        <p className="mb-2 font-heading text-sm font-extrabold text-coral-dark">{cat.title}</p>
                        <ul className="space-y-1">
                          {getServicesByCategory(cat.slug).map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="block rounded-lg px-2 py-1 text-[15px] text-charcoal hover:bg-sky-subtle hover:text-primary"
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

            {links.filter((l) => l.href !== "/aftercare").map((l) => (
              <Link key={l.href} href={l.href} className={navLink(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/book-appointment"
              onClick={() => trackConversionEvent("appointment_button_click", { ui_location: "header" })}
              className="hidden min-h-[46px] items-center whitespace-nowrap rounded-full bg-secondary px-6 font-heading text-[15px] font-extrabold text-primary-dark shadow-card transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Book a Visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-subtle text-primary ${hiddenFrom}`}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={`fixed inset-x-0 bottom-0 top-[73px] md:top-[113px] overflow-y-auto bg-white px-5 pb-32 pt-6 ${hiddenFrom}`}
        >
          <nav aria-label="Mobile" className="grid gap-2">
            {[{ href: "/services", label: "Services" }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl bg-surface-soft px-5 py-4 font-heading text-xl font-bold text-primary-dark"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "mobile_menu" })}
            className="mt-6 flex items-center gap-2 px-2 text-lg font-semibold text-primary"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {clinicConfig.contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
