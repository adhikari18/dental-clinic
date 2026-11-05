import { generalAndRestorativeServices } from "./servicesGeneralRestorative";
import { cosmeticAndSpecialtyServices } from "./servicesCosmeticSpecialty";
import { DentalServiceData, ServiceCategorySlug } from "./types";

const rawServices: DentalServiceData[] = [
  ...generalAndRestorativeServices,
  ...cosmeticAndSpecialtyServices,
];

/**
 * Only return services that the clinic actively offers (`isOffered: true`).
 * Per requirements: "Do not create pages for treatments the clinic does not offer."
 */
export const allOfferedServices: DentalServiceData[] = rawServices.filter(
  (s) => s.isOffered
);

export const featuredHomeServices: DentalServiceData[] = allOfferedServices
  .filter((s) => s.isFeaturedOnHome)
  .slice(0, 6);

export function getServiceBySlug(slug: string): DentalServiceData | undefined {
  return allOfferedServices.find((s) => s.slug === slug);
}

export function getServicesByCategory(
  category: ServiceCategorySlug
): DentalServiceData[] {
  return allOfferedServices.filter((s) => s.category === category);
}

export function getRelatedServices(slugs: string[]): DentalServiceData[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is DentalServiceData => Boolean(s));
}

export const serviceCategories: {
  slug: ServiceCategorySlug;
  title: string;
  description: string;
}[] = [
  {
    slug: "general-preventive",
    title: "General & Preventive Dentistry",
    description:
      "Routine preventive care, ultra-low-radiation diagnostics, periodontal therapy, and same-day emergency relief designed to protect your natural teeth.",
  },
  {
    slug: "restorative",
    title: "Restorative Dentistry",
    description:
      "Biocompatible, custom-crafted ceramic crowns, bridges, 3D-guided dental implants, and gentle root canal therapy to rebuild lasting chewing strength.",
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    description:
      "Conservative, natural-looking aesthetic enhancements—from professional whitening and same-day bonding to handcrafted porcelain veneers.",
  },
  {
    slug: "additional-specialty",
    title: "Orthodontics, Comfort & Specialty Care",
    description:
      "Clear aligner therapy, custom 3D night guards, family pediatric care, same-day CAD/CAM restorations, and anxiety-free sedation options.",
  },
];

