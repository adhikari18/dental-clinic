import { ChevronDown } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { getFaqSchema } from "@/lib/structuredData";
import type { ServiceFAQ } from "@/content/types";

export function FAQAccordion({
  faqs,
  includeSchema = true,
}: {
  faqs: ServiceFAQ[];
  includeSchema?: boolean;
}) {
  return (
    <>
      {includeSchema && faqs.length > 0 && <JsonLd data={getFaqSchema(faqs)} />}
      <div className="divide-y divide-surface-sand overflow-hidden rounded-xl border border-surface-sand bg-white shadow-card">
        {faqs.map((faq) => (
          <details key={faq.question} className="group open:bg-secondary-subtle/50">
            <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 font-heading text-[17px] font-bold text-primary hover:bg-secondary-subtle/60">
              <span>{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-secondary-dark transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="max-w-3xl px-6 pb-6 text-base leading-relaxed text-charcoal-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
