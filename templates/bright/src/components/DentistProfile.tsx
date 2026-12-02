import Image from "next/image";
import Link from "next/link";
import { GraduationCap, HeartHandshake } from "lucide-react";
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
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="relative mx-auto w-full max-w-md lg:col-span-5">
        <div aria-hidden="true" className="blob absolute -inset-4 bg-secondary-light" />
        <div className="blob-alt relative aspect-[4/5] overflow-hidden border-8 border-white bg-surface-sand shadow-editorial">
          <Image
            src={dentist.image}
            alt={dentist.imageAlt}
            fill
            sizes="(max-width: 1024px) 90vw, 440px"
            className="object-cover"
          />
        </div>
      </div>
      <div className="space-y-6 lg:col-span-7">
        <Eyebrow>Meet your dentist</Eyebrow>
        <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-5xl">{dentist.name}</h2>
        <p className="text-lg font-semibold text-coral-dark">{dentist.role}</p>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal">
          {(full ? dentist.fullBio.slice(0, 2) : dentist.fullBio.slice(0, 1)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {full ? (
          <div className="grid gap-6 pt-2 sm:grid-cols-2">
            <div className="rounded-3xl bg-sky-subtle p-6">
              <h3 className="mb-4 flex items-center gap-2 font-heading text-lg font-extrabold">
                <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                Education
              </h3>
              <ul className="space-y-3 text-[15px]">
                {dentist.education.map((e) => (
                  <li key={e.degree}>
                    <span className="block font-semibold text-charcoal">{e.degree}</span>
                    <span className="text-charcoal-muted">{e.institution}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-mint-subtle p-6">
              <h3 className="mb-4 flex items-center gap-2 font-heading text-lg font-extrabold">
                <HeartHandshake className="h-5 w-5 text-mint-dark" aria-hidden="true" />
                Focus areas
              </h3>
              <PlainList items={dentist.clinicalFocus} />
            </div>
          </div>
        ) : (
          <Link
            href="/about"
            className="inline-flex min-h-[48px] items-center rounded-full border-2 border-primary/25 px-6 font-heading font-extrabold text-primary hover:border-primary"
          >
            Read the full biography
          </Link>
        )}
      </div>
    </div>
  );
}
