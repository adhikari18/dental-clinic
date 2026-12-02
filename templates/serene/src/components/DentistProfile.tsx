import Image from "next/image";
import Link from "next/link";
import type { DentistProfileData } from "@/content/types";
import { Eyebrow, PlainList } from "./ui";

export function DentistProfile({
  dentist,
  full = false,
}: {
  dentist: DentistProfileData;
  full?: boolean;
}) {
  return (
    <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
      <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
        <div className="relative aspect-[3/4] overflow-hidden rounded-arch bg-surface-sand">
          <Image src={dentist.image} alt={dentist.imageAlt} fill sizes="(max-width: 1024px) 90vw, 440px" className="object-cover" />
        </div>
      </div>
      <div className="space-y-7 lg:col-span-7">
        <Eyebrow>Meet your dentist</Eyebrow>
        <blockquote className="font-heading text-2xl italic leading-snug text-primary sm:text-[2rem]">
          &ldquo;{dentist.philosophyQuote}&rdquo;
        </blockquote>
        <div>
          <h2 className="font-heading text-3xl sm:text-4xl">{dentist.name}</h2>
          <p className="mt-1 text-[13px] uppercase tracking-[0.22em] text-secondary-dark">{dentist.role}</p>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal-muted">
          {(full ? dentist.fullBio.slice(0, 2) : dentist.fullBio.slice(0, 1)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {full ? (
          <div className="grid gap-10 border-t border-surface-sand pt-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-heading text-xl">Education</h3>
              <ul className="space-y-3 text-[15px]">
                {dentist.education.map((e) => (
                  <li key={e.degree}>
                    <span className="block text-charcoal">{e.degree}</span>
                    <span className="text-charcoal-muted">{e.institution}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl">Focus areas</h3>
              <PlainList items={dentist.clinicalFocus} />
            </div>
          </div>
        ) : (
          <Link
            href="/about"
            className="inline-block border-b border-secondary pb-1 text-[13px] uppercase tracking-[0.2em] text-primary hover:text-secondary-dark"
          >
            Read the full biography
          </Link>
        )}
      </div>
    </div>
  );
}
