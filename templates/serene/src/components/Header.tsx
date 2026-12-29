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
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

/** `patientLinks` is empty until a patient tool or aftercare guide is published. */
export function Header({ patientLinks }: { patientLinks: NavLink[] }) {
  const links = [...linksBefore, ...patientLinks, ...linksAfter];
  const roomy = patientLinks.length === 0;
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
    `py-3.5 text-[13px] uppercase transition-colors ${roomy ? "tracking-[0.2em]" : "tracking-[0.12em] xl:tracking-[0.16em]"} ${
      active(href) ? "text-secondary-dark" : "text-charcoal hover:text-secondary-dark"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-surface-sand bg-surface-soft/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 sm:h-20 sm:px-10">
        <a
          href={clinicConfig.contact.phoneHref}
          onClick={() => trackConversionEvent("call_click", { ui_location: "header" })}
          className="hidden text-[13px] uppercase tracking-[0.18em] text-charcoal hover:text-secondary-dark lg:block"
        >
          {clinicConfig.contact.phoneDisplay}
        </a>
        <span className="lg:hidden" />

        <Link href="/" className="text-center font-heading text-xl tracking-tight text-primary sm:text-[1.65rem]">
          {clinicConfig.name}
        </Link>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="/book-appointment"
            onClick={() => trackConversionEvent("appointment_button_click", { ui_location: "header" })}
            className="hidden min-h-[44px] items-center whitespace-nowrap rounded-sm bg-primary px-5 text-[12px] font-medium uppercase tracking-[0.18em] text-white hover:bg-primary-dark sm:inline-flex"
          >
            Book a Visit
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center text-primary lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav aria-label="Primary" className="hidden border-t border-surface-sand lg:block">
        <div className={`relative mx-auto flex max-w-6xl items-center justify-center px-10 ${roomy ? "gap-10" : "gap-4 xl:gap-6"}`}>
          <div
            ref={dropdownRef}
            className="flex items-center"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link href="/services" onClick={() => setServicesOpen(false)} className={navLink("/services")}>
              Treatments
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setServicesOpen((prev) => !prev);
              }}
              aria-expanded={servicesOpen}
              aria-label="Toggle treatments menu"
              className="-mr-1.5 inline-flex w-7 items-center justify-center py-3.5 text-charcoal hover:text-secondary-dark"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute inset-x-10 top-full pt-px">
                <div className="grid grid-cols-4 gap-8 border border-surface-sand bg-surface-soft p-8 shadow-editorial">
                  {serviceCategories.map((cat) => (
                    <div key={cat.slug}>
                      <p className="mb-3 font-heading text-lg text-primary">{cat.title}</p>
                      <ul className="space-y-1.5">
                        {getServicesByCategory(cat.slug).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="text-[15px] text-charcoal-muted hover:text-secondary-dark"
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
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-surface-soft px-6 pb-32 pt-8 text-center sm:top-20 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {[{ href: "/services", label: "Treatments" }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 font-heading text-3xl text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "mobile_menu" })}
            className="mt-8 inline-block text-[13px] uppercase tracking-[0.2em] text-secondary-dark"
          >
            Call {clinicConfig.contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
