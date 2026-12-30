"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { clinicConfig } from "@/content/clinicConfig";
import { isPrivatePath } from "@/lib/patient-tools/privacy.mjs";

const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Lightweight, deferred analytics and conversion scripts. They load only when a
 * measurement ID is configured, and never on the patient tools or aftercare guides.
 *
 * A script that has loaded keeps running as visitors move between pages without a reload,
 * so links between the two kinds of page load the next page in full. That way a tracked
 * page and a private page never share a document.
 *
 * The booking form's robot check (useTurnstile) is kept off private pages the same way.
 *
 * `basePath` is the subfolder the site is served from, if any.
 */
export function AnalyticsScripts({ basePath }: { basePath: string }) {
  const pathname = usePathname();
  const isPrivate = isPrivatePath(pathname);

  useEffect(() => {
    if (!ga4Id && !gtmId && !clinicConfig.turnstileSiteKey) return;
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || link.origin !== window.location.origin) return;
      if (isPrivatePath(link.pathname.slice(basePath.length)) === isPrivate) return;
      event.preventDefault();
      event.stopPropagation();
      window.location.assign(link.href);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [basePath, isPrivate]);

  if (isPrivate) return null;

  return (
    <>
      {ga4Id && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4Id}', {
                anonymize_ip: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
        </>
      )}

      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}
    </>
  );
}
