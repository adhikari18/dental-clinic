import type { Metadata } from "next";
import { clinicConfig } from "@/content/clinicConfig";

interface CreateMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Generates standardized Next.js Metadata with canonical URLs, Open Graph,
 * Twitter cards, and robots directives.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogType = "website",
  publishedTime,
  modifiedTime,
}: CreateMetadataOptions): Metadata {
  const baseUrl = clinicConfig.urls.siteUrl.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = cleanPath === "/" ? baseUrl : `${baseUrl}${cleanPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: `${clinicConfig.name} — ${clinicConfig.cityState}`,
      locale: "en_US",
      type: ogType,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: `${baseUrl}/images/clinic-hero.jpg`,
          width: 1200,
          height: 630,
          alt: `${clinicConfig.name} — Modern Family & Cosmetic Dentistry in ${clinicConfig.cityState}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/images/clinic-hero.jpg`],
    },
  };
}

