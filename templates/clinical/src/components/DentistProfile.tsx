import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
    <div className="grid gap-10 overflow-hidden rounded-2xl border border-surface-sand bg-white shadow-card lg:grid-cols-12 lg:gap-0">
      <div className="relative min-h-[420px] bg-surface-sand lg:col-span-5">
        <Image
          src={dentist.image}
          alt={dentist.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover object-top"
        />
      </div>
      <div className="space-y-6 px-6 pb-10 sm:px-10 lg:col-span-7 lg:py-12">
        <Eyebrow>Meet your dentist</Eyebrow>
        <div>
          <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-[2.6rem]">{dentist.name}</h2>
          <p className="mt-2 text-lg font-medium text-secondary-dark">{dentist.role}</p>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal">
          {(full ? dentist.fullBio.slice(0, 2) : dentist.fullBio.slice(0, 1)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {full ? (
          <div className="grid gap-8 border-t border-surface-sand pt-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-heading text-lg font-bold">Education</h3>
              <ul className="space-y-3 text-[15px]">
                {dentist.education.map((e) => (
                  <li key={e.degree} className="border-l-2 border-secondary pl-3">
                    <span className="block font-medium text-charcoal">{e.degree}</span>
                    <span className="text-charcoal-muted">{e.institution}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-lg font-bold">Focus areas</h3>
              <PlainList items={dentist.clinicalFocus} />
            </div>
          </div>
        ) : (
          <>
            <ul className="flex flex-wrap gap-2">
              {dentist.clinicalFocus.slice(0, 4).map((f) => (
                <li key={f} className="rounded-md bg-secondary-subtle px-3 py-1.5 text-sm font-medium text-primary">
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-heading font-bold text-primary hover:underline"
            >
              Read the full biography <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
