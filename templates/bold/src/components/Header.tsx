"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight, Phone } from "lucide-react";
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
  const menuFrom = roomy ? "gap-0.5 lg:flex" : "gap-0.5 xl:flex";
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
    `whitespace-nowrap rounded-full px-3.5 py-2 font-heading text-[15px] font-medium transition-colors ${
      active(href) ? "bg-primary text-white" : "text-primary hover:bg-surface-sandLight"
    }`;

  return (
    <header className="sticky top-0 z-50 px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl border border-surface-sand bg-white/90 pl-4 pr-2 shadow-[0_10px_30px_-20px_rgba(17,24,39,0.4)] backdrop-blur sm:pl-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary">
            <svg viewBox="0 0 32 32" className="h-5 w-5">
              <path
                d="M16 7.5c-2.8 0-4.2.9-5.6.9v5.8c0 4.8 2.3 9.6 3.7 9.6s.9-4.8 1.9-4.8.9 4.8 1.9 4.8 3.7-4.8 3.7-9.6V8.4c-1.4 0-2.8-.9-5.6-.9z"
                fill="#111827"
              />
            </svg>
          </span>
          <span className="font-heading text-lg font-bold leading-tight tracking-tight text-primary text-balance">{clinicConfig.name}</span>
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
                className="inline-flex h-9 w-7 items-center justify-center text-primary"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-4">
                <div className="grid grid-cols-2 gap-3 rounded-3xl bg-primary p-3 shadow-editorial">
                  {serviceCategories.map((cat) => (
                    <div key={cat.slug} className="rounded-2xl bg-white/5 p-5">
                      <p className="mb-3 font-heading text-sm font-bold uppercase tracking-wide text-secondary">
                        {cat.title}
                      </p>
                      <ul className="space-y-1.5">
                        {getServicesByCategory(cat.slug).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="text-[15px] text-white/80 hover:text-white hover:underline"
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
          <Link
            href="/book-appointment"
            onClick={() => trackConversionEvent("appointment_button_click", { ui_location: "header" })}
            className="group hidden min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-primary pl-5 pr-2 font-heading text-[15px] font-bold text-white sm:inline-flex"
          >
            Book a Visit
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-primary transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white ${hiddenFrom}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={`fixed inset-x-2 bottom-2 top-[80px] overflow-y-auto rounded-2xl bg-primary px-5 pb-32 pt-6 sm:inset-x-3 sm:top-[84px] ${hiddenFrom}`}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ href: "/services", label: "Services" }, ...links].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-heading text-3xl font-bold text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={clinicConfig.contact.phoneHref}
            onClick={() => trackConversionEvent("call_click", { ui_location: "mobile_menu" })}
            className="mt-8 inline-flex items-center gap-2 font-heading text-lg font-bold text-secondary"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {clinicConfig.contact.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
