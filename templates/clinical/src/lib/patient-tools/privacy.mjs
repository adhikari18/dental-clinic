/**
 * Pages that can say something about a visitor's health: the patient tools and the
 * aftercare guides. Analytics never runs on them (see AnalyticsScripts and analytics.ts).
 */
const PRIVATE_SECTIONS = ["/patient-tools", "/aftercare"];

/**
 * @param {string} pathname Path without the site's base path.
 */
export function isPrivatePath(pathname) {
  return PRIVATE_SECTIONS.some((section) => pathname === section || pathname.startsWith(`${section}/`));
}
