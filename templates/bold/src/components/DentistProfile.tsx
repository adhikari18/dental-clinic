import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <div className="grid gap-3 lg:grid-cols-12">
      <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] bg-surface-sand lg:col-span-5">
        <Image src={dentist.image} alt={dentist.imageAlt} fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover object-top" />
        <p className="absolute bottom-5 left-5 rotate-[-3deg] rounded-xl bg-secondary px-4 py-2 font-heading font-bold text-primary shadow-editorial">
          {dentist.role}
        </p>
      </div>
      <div className="flex flex-col justify-center space-y-6 rounded-[2rem] border border-surface-sand bg-white p-7 sm:p-12 lg:col-span-7">
        <Eyebrow>Meet your dentist</Eyebrow>
        <h2 className="font-heading text-4xl font-bold leading-[1.02] sm:text-6xl">{dentist.name}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal-muted">
          {(full ? dentist.fullBio.slice(0, 2) : dentist.fullBio.slice(0, 1)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {full ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-surface-soft p-6">
              <h3 className="mb-4 font-heading text-lg font-bold">Education</h3>
              <ul className="space-y-3 text-[15px]">
                {dentist.education.map((e) => (
                  <li key={e.degree}>
                    <span className="block font-medium">{e.degree}</span>
                    <span className="text-charcoal-muted">{e.institution}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-surface-soft p-6">
              <h3 className="mb-4 font-heading text-lg font-bold">Focus areas</h3>
              <PlainList items={dentist.clinicalFocus} />
            </div>
          </div>
        ) : (
          <Link href="/about" className="inline-flex w-fit items-center gap-2 font-heading text-lg font-bold text-primary underline decoration-secondary decoration-4 underline-offset-4">
            Read the full biography <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
