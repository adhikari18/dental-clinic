import { clinicConfig, dentists } from "@/content/clinicConfig";
import { allOfferedServices } from "@/content/services";
import {
  BlogArticleData,
  DentalServiceData,
  ServiceFAQ,
} from "@/content/types";

const baseUrl = clinicConfig.urls.siteUrl.replace(/\/$/, "");

/**
 * Generates Dentist + LocalBusiness + Organization + WebSite JSON-LD graph.
 * STRICT COMPLIANCE: Never includes fabricated AggregateRating or Review schema
 * unless explicitly verified by the practice.
 */
export function getDentistLocalBusinessSchema() {
  const openingHoursSpecification = clinicConfig.hours
    .filter((h) => !h.isClosed && h.opens && h.closes)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
        "@id": `${baseUrl}/#dentist`,
        name: clinicConfig.name,
        legalName: clinicConfig.legalName,
        description: `${clinicConfig.name} is a modern family, restorative, and cosmetic dental clinic in ${clinicConfig.cityState} offering preventive care, dental implants, porcelain crowns, veneers, and same-day emergency dentistry.`,
        url: baseUrl,
        telephone: clinicConfig.contact.phoneDisplay,
        email: clinicConfig.contact.email,
        image: `${baseUrl}/images/clinic-hero.jpg`,
        priceRange: "$$",
        isAcceptingNewPatients: true,
        medicalSpecialty: "Dentistry",
        address: {
          "@type": "PostalAddress",
          streetAddress: clinicConfig.address.street,
          addressLocality: clinicConfig.address.city,
          addressRegion: clinicConfig.address.state,
          postalCode: clinicConfig.address.postalCode,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: clinicConfig.GeoCoordinates.latitude,
          longitude: clinicConfig.GeoCoordinates.longitude,
        },
        areaServed: [
          {
            "@type": "City",
            name: clinicConfig.city,
          },
          ...clinicConfig.nearbyNeighborhoods.map((neighborhood) => ({
            "@type": "Place",
            name: neighborhood,
          })),
        ],
        openingHoursSpecification,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Dental Services",
          itemListElement: allOfferedServices.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "MedicalProcedure",
              name: service.title,
              url: `${baseUrl}/services/${service.slug}`,
            },
          })),
        },
        sameAs: Object.values(clinicConfig.urls.social),
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: clinicConfig.name,
        url: baseUrl,
        logo: `${baseUrl}/images/clinic-hero.jpg`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: clinicConfig.contact.phoneDisplay,
          contactType: "customer service",
          areaServed: "US",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: `${clinicConfig.name} | Dentist in ${clinicConfig.cityState}`,
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? baseUrl : `${baseUrl}${item.path}`,
    })),
  };
}

export function getDentistPersonSchema() {
  const lead = dentists[0];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/about#${lead.id}`,
    name: lead.name,
    jobTitle: lead.role,
    description: lead.shortBio,
    image: `${baseUrl}${lead.image}`,
    worksFor: {
      "@id": `${baseUrl}/#dentist`,
    },
    knowsAbout: lead.clinicalFocus,
  };
}

export function getServicePageSchema(service: DentalServiceData) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${baseUrl}/services/${service.slug}#webpage`,
        url: `${baseUrl}/services/${service.slug}`,
        name: service.metaTitle,
        description: service.metaDescription,
      },
      {
        "@type": "Service",
        "@id": `${baseUrl}/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.categoryLabel,
        description: service.metaDescription,
        url: `${baseUrl}/services/${service.slug}`,
        provider: {
          "@id": `${baseUrl}/#dentist`,
        },
        areaServed: {
          "@type": "City",
          name: clinicConfig.city,
        },
      },
    ],
  };
}

export function getFaqSchema(faqs: ServiceFAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBlogArticleSchema(article: BlogArticleData) {
  const author =
    dentists.find((d) => d.id === article.authorId) || dentists[0];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${baseUrl}/blog/${article.slug}#article`,
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.credentials,
      url: `${baseUrl}/about`,
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${article.slug}`,
    },
    image: `${baseUrl}/images/clinic-hero.jpg`,
  };
}

