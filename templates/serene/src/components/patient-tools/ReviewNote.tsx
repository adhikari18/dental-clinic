import { ShieldCheck } from "lucide-react";
import type { Review } from "@/content/patientTools/types";

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/**
 * Invisible mark on pages showing content a dentist hasn't approved. The live build stops if
 * it finds one (scripts/build-azure.mjs).
 */
export function DraftMarker({ reviews }: { reviews: (Review | undefined)[] }) {
  return reviews.some((r) => r && r.status !== "published") ? <span hidden data-draft-content /> : null;
}

/** Who approved the content and when. Shows nothing until it has really been published. */
export function ReviewedBy({ review, className = "" }: { review: Review; className?: string }) {
  if (review.status !== "published" || !review.reviewerName || !review.lastReviewed) return null;
  return (
    <p className={`flex items-start gap-2 text-sm text-charcoal-muted ${className}`}>
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        Reviewed by {review.reviewerName}
        {review.reviewerCredentials ? `, ${review.reviewerCredentials}` : ""} on {formatDate(review.lastReviewed)}
      </span>
    </p>
  );
}
