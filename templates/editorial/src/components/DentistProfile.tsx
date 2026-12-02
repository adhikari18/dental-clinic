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
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
      <div className="lg:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-sand">
          <Image
            src={dentist.image}
            alt={dentist.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover"
          />
        </div>
      </div>
      <div className="space-y-6 lg:col-span-7">
        <Eyebrow>Meet your dentist</Eyebrow>
        <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-5xl">
          {dentist.name}
        </h2>
        <p className="text-lg text-charcoal-muted">{dentist.role}</p>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal">
          {(full ? dentist.fullBio.slice(0, 2) : dentist.fullBio.slice(0, 1)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {full ? (
          <div className="grid gap-10 border-t border-surface-sand pt-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-heading text-lg font-semibold">Education</h3>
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
              <h3 className="mb-4 font-heading text-lg font-semibold">Focus areas</h3>
              <PlainList items={dentist.clinicalFocus} />
            </div>
          </div>
        ) : (
          <Link
            href="/about"
            className="inline-block font-heading font-medium text-primary underline underline-offset-4"
          >
            Read the full biography
          </Link>
        )}
      </div>
    </div>
  );
}
