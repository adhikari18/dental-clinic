import { ChevronDown, Phone } from "lucide-react";
import type { ClinicContact, UrgentGuidance } from "@/content/patientTools/types";

const callButton =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-red-800 px-6 text-base font-semibold text-white hover:bg-red-900";

export const CallButton = ({ contact, className = callButton }: { contact: ClinicContact; className?: string }) => (
  <a href={contact.phoneHref} className={className}>
    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
    <span>Call {contact.phoneDisplay}</span>
  </a>
);

function Signs({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold !text-red-950">{heading}</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

/** Every warning sign, with first aid. `extra` adds signs for one treatment. */
export function UrgentDetails({ guidance, contact, extra = [], firstAid = true }: { guidance: UrgentGuidance; contact: ClinicContact; extra?: string[]; firstAid?: boolean }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Signs heading={guidance.emergency.heading} items={[...extra, ...guidance.emergency.signs]} />
        <Signs heading={guidance.callNow.heading} items={guidance.callNow.signs} />
      </div>
      <p className="text-base">
        After hours, call{" "}
        <a href={contact.afterHoursHref} className="font-semibold underline underline-offset-4">
          {contact.afterHoursDisplay}
        </a>
        . {contact.afterHoursNote}
      </p>
      {firstAid && guidance.firstAid.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-heading text-lg font-semibold !text-red-950">What to do while you get help</h3>
          {guidance.firstAid.map((f) => (
            <details key={f.title} className="group/aid rounded-lg bg-white/70 px-4">
              <summary className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 font-semibold">
                {f.title}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open/aid:rotate-180" aria-hidden="true" />
              </summary>
              <ol className="list-decimal space-y-1.5 pb-4 pl-5 text-base leading-relaxed">
                {f.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
