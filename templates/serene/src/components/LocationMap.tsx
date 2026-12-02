import { clinicConfig } from "@/content/clinicConfig";

/** Lazy-loaded embedded map. Only used on the Contact page to protect Core Web Vitals. */
export function LocationMap() {
  const q = encodeURIComponent(
    `${clinicConfig.name} ${clinicConfig.address.fullFormatted}`
  );
  return (
    <div className="overflow-hidden rounded-3xl bg-surface-sand">
      <iframe
        title={`Map showing the location of ${clinicConfig.name}`}
        src={`https://maps.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[380px] w-full border-0"
      />
    </div>
  );
}
