"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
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
  const menuFrom = roomy ? "gap-9 lg:flex" : "gap-[1.35rem] xl:flex";
  const hiddenFrom = roomy ? "lg:hidden" : "xl:hidden";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close menus on route navigation
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    if (servicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen]);

  // Close desktop dropdown on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    }
    if (servicesOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  const active = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-surface-sand/80 bg-surface-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="font-heading text-xl font-semibold leading-tight tracking-tight text-primary text-balance"
        >
          {clinicConfig.name}
        </Link>

        <nav aria-label="Primary" className={`hidden items-center ${menuFrom}`}>
          {/* Services Menu with Click / Hover Toggle & Auto-Close */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center">
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className={`py-6 text-[15px] hover:text-primary ${
                  active("/services") ? "text-primary" : "text-charcoal"
                }`}
              >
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
                className="ml-1 inline-flex items-center py-6 text-charcoal hover:text-primary focus:outline-none"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-1">
                <div className="grid grid-cols-2 gap-x-10 gap-y-7 rounded-2xl border border-surface-sand bg-white p-8 shadow-editorial">
                  {serviceCategories.map((cat) => (
                    <div key={cat.slug}>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-dark">
                        {cat.title}
                      </p>
                      <ul className="space-y-1.5">
                        {getServicesByCategory(cat.slug).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="text-[15px] text-charcoal hover:text-primary hover:underline"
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
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap text-[15px] hover:text-primary ${
                active(l.href) ? "text-primary" : "text-charcoal"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/book-appointment"
            onClick={() =>
              trackConversionEvent("appointment_button_click", {
                ui_location: "header",
              })
            }
            className="hidden min-h-[44px] items-center whitespace-nowrap rounded-full bg-primary px-6 font-heading text-[15px] font-medium text-white hover:bg-primary-dark sm:inline-flex"
          >
            Book Appointment
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-primary ${hiddenFrom}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white px-5 pb-32 pt-6 ${hiddenFrom}`}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ href: "/services", label: "Services" }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-surface-sand py-4 font-heading text-2xl text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() =>
              trackConversionEvent("call_click", { ui_location: "mobile_menu" })
            }
            className="mt-8 block text-lg text-charcoal-muted"
          >
            Call {clinicConfig.contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
