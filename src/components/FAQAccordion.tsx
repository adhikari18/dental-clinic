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
          <details key={faq.question} className="group py-1">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-heading text-lg font-medium text-primary">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="text-2xl font-light text-secondary-dark transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-base leading-relaxed text-charcoal-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </>
  );
}
