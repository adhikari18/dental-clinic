import type { Metadata } from "next";
import "@/components/patient-tools/patient-tools.css";

// Other pages and sites see only this site's address, not which tool a visitor came from.
export const metadata: Metadata = { referrer: "origin" };

export default function PatientToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
