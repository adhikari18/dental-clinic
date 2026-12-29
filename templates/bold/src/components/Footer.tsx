import Link from "next/link";
import { clinicConfig } from "@/content/clinicConfig";
import { patientNavLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";

const a = "text-white/70 hover:text-secondary";
const head = "mb-4 font-heading text-sm font-bold uppercase tracking-wide text-secondary";

export function Footer() {
  return (
    <footer className="px-2 pb-28 sm:px-3 lg:pb-3">
      <div className="overflow-hidden rounded-[2rem] bg-primary text-white/70 sm:rounded-[2.5rem]">
        <div className="mx-auto max-w-7xl px-6 pt-16 sm:px-10">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="space-y-4 md:col-span-4">
              <address className="space-y-2 text-[15px] not-italic">
                <p className="font-heading text-lg font-bold text-white">{clinicConfig.address.fullFormatted}</p>
                <p>
                  <a href={clinicConfig.contact.phoneHref} className="font-heading text-2xl font-bold text-secondary hover:underline">
                    {clinicConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${clinicConfig.contact.email}`} className={a}>
                    {clinicConfig.contact.email}
                  </a>
                </p>
              </address>
              <ul className="space-y-1 pt-2 text-sm">
                {clinicConfig.hours.map((h) => (
                  <li key={h.days}>
                    <span className="text-white">{h.days}:</span> {h.isClosed ? "Closed" : h.hours}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <p className={head}>Services</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
                {allOfferedServices.slice(0, 10).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className={a}>
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" className="font-bold text-white underline underline-offset-4">
                    All services
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className={head}>Practice</p>
              <ul className="space-y-2.5 text-[15px]">
                <li><Link href="/about" className={a}>About</Link></li>
                <li><Link href="/new-patients" className={a}>New Patients</Link></li>
                <li><Link href="/insurance-financing" className={a}>Insurance</Link></li>
                <li><Link href="/reviews" className={a}>Reviews</Link></li>
                {patientNavLinks.map((l) => (
                  <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>
                ))}
                <li><Link href="/faq" className={a}>FAQ</Link></li>
                <li><Link href="/contact" className={a}>Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-6 text-sm sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {clinicConfig.legalName}</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className={a}>Privacy</Link>
              <Link href="/accessibility" className={a}>Accessibility</Link>
              <Link href="/terms" className={a}>Terms</Link>
            </div>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap px-4 pb-4 text-center font-heading text-[7.5vw] font-bold leading-[0.8] tracking-tighter text-white/[0.06]"
        >
          {clinicConfig.name}
        </p>
      </div>
    </footer>
  );
}
