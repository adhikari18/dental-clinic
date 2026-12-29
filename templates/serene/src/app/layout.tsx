import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { JsonLd } from "@/components/JsonLd";
import { getDentistLocalBusinessSchema } from "@/lib/structuredData";
import { clinicConfig } from "@/content/clinicConfig";
import { DemoClinicName } from "@/lib/demoClinicName";
import { patientNavLinks } from "@/content/patientTools";

const headingFont = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#22423F",
};

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.urls.siteUrl),
  title: {
    default: `${clinicConfig.name} | Family & Cosmetic Dentist in ${clinicConfig.cityState}`,
    template: `%s`,
  },
  description: `Experience calm, modern family and cosmetic dentistry at ${clinicConfig.name} in ${clinicConfig.cityState}. Preventive cleanings, dental implants, porcelain crowns, veneers, and same-day emergency care.`,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface-soft text-charcoal antialiased selection:bg-secondary-light selection:text-primary-dark">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-sm focus:bg-primary focus:px-5 focus:py-3 focus:font-heading focus:text-sm focus:font-medium focus:text-white focus:shadow-editorial"
        >
          Skip to main content
        </a>

        <JsonLd data={getDentistLocalBusinessSchema()} />

        <Header patientLinks={patientNavLinks} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <MobileStickyCTA />
        <DemoClinicName placeholder={clinicConfig.name} />
        <AnalyticsScripts basePath={process.env.NEXT_PUBLIC_BASE_PATH ?? ""} />
      </body>
    </html>
  );
}
