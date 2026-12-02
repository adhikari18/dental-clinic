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
      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-surface-sand bg-white px-6 shadow-sm open:shadow-card"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-heading text-lg font-bold text-primary-dark">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-subtle text-xl text-secondary-dark transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-base leading-relaxed text-charcoal-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
