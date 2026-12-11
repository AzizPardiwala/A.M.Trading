import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found — A.M. Trading",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24 text-center" aria-label="Page not found">
        <p className="text-display font-semibold text-text-primary mb-4">404</p>
        <h1 className="text-heading-1 font-semibold text-text-primary mb-4">
          Page not found
        </h1>
        <p className="text-body-lg text-text-secondary max-w-xl mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Browse our
          catalogue or get in touch for wholesale enquiries.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </Container>
  );
}
