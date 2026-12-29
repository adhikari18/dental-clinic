"use client";

import { useState } from "react";
import { Check, Printer, Share2 } from "lucide-react";
import { pt } from "../patientToolsTheme";

export function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={pt.secondary}>
      <Printer className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  );
}

/** Shares this page's address, with nothing a visitor has entered. */
export function ShareButton({ label, title }: { label: string; title: string }) {
  const [message, setMessage] = useState("");
  const share = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied");
        window.setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      // Closing the share sheet isn't a failure.
      if (!(error instanceof Error && error.name === "AbortError")) setMessage("Copy the address from your browser to share it");
    }
  };
  return (
    <>
      <button type="button" onClick={share} className={pt.secondary}>
        {message === "Link copied" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
        {message || label}
      </button>
      <span role="status" className="sr-only">
        {message}
      </span>
    </>
  );
}
