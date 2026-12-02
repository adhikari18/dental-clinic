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
      <div className="divide-y divide-surface-sand border-y border-surface-sand">
        {faqs.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-heading text-xl text-primary">
              <span>{faq.question}</span>
              <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                <span className="absolute left-0 top-1/2 h-px w-4 bg-secondary-dark" />
                <span className="absolute left-1/2 top-0 h-4 w-px bg-secondary-dark transition-transform group-open:rotate-90" />
              </span>
            </summary>
            <p className="max-w-2xl pb-7 text-base leading-relaxed text-charcoal-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
