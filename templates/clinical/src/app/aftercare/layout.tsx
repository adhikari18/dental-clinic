import type { Metadata } from "next";
import "@/components/patient-tools/patient-tools.css";

// Other pages and sites see only this site's address, not which guide a visitor read.
export const metadata: Metadata = { referrer: "origin" };

export default function AftercareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
