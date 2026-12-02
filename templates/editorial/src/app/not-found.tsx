import Link from "next/link";
import { Container, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section tone="soft" className="min-h-[60vh]">
      <Container narrow>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-dark">404</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-6xl">Page not found.</h1>
        <p className="mt-6 text-xl text-charcoal-muted">
          The page may have moved. Try one of these instead.
        </p>
        <ul className="mt-8 space-y-3 text-lg">
          <li><Link href="/" className="text-primary underline underline-offset-4">Home</Link></li>
          <li><Link href="/services" className="text-primary underline underline-offset-4">Services</Link></li>
          <li><Link href="/book-appointment" className="text-primary underline underline-offset-4">Book an appointment</Link></li>
        </ul>
      </Container>
    </Section>
  );
}
