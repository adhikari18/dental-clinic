"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, Phone } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-20 sm:py-28 bg-surface-soft">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-surface-sand bg-surface-white p-8 shadow-editorial sm:p-12">
          <h1 className="font-heading text-3xl font-semibold text-primary">
            Something Went Wrong
          </h1>
          <p className="mt-3 text-base text-charcoal-muted">
            We encountered an unexpected error loading this page. Please try
            refreshing or call our office directly if you need to schedule an
            appointment.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-heading text-sm font-semibold text-white hover:bg-primary-dark"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-surface-sand bg-surface-white px-6 py-2.5 font-heading text-sm font-semibold text-primary hover:bg-surface-soft"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <a
              href={clinicConfig.contact.phoneHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-surface-sand bg-surface-soft px-6 py-2.5 font-heading text-sm font-semibold text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {clinicConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

