"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion, useReducedMotion } from "framer-motion";

const collage = [
  { src: "/placeholder-product.svg", alt: "Premium Strawberry Syrup bottle (placeholder)", label: "Syrups & Crushes" },
  { src: "/placeholder-product.svg", alt: "Double Cream carton (placeholder)", label: "Cream & Dairy" },
  { src: "/placeholder-product.svg", alt: "Aged Cheddar block (placeholder)", label: "Cheese" },
  { src: "/placeholder-product.svg", alt: "Tomato and Basil Sauce jar (placeholder)", label: "Sauces" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden bg-primary text-white" aria-labelledby="hero-heading">
      {/* Energy: gold halo + oversized watermark monogram */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 select-none font-display text-[220px] font-bold leading-none text-white/[0.04] lg:text-[320px]"
      >
        AM
      </span>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-accent" />

      <Container size="xl">
        <div className="relative mx-auto max-w-4xl pt-20 text-center lg:pt-28">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-accent backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Established Family Wholesaler
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...fade(0.1)}
            className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-8xl"
          >
            Premium ingredients
            <br />
            for <span className="text-accent">professional kitchens</span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/75 lg:text-xl"
          >
            Syrups, dairy, cheese, sauces, frozen foods and bakery ingredients —
            supplied with personal service to bakeries, cafés, restaurants,
            hotels and caterers.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              asChild
              className="w-full !bg-accent !text-text-on-accent shadow-[0_16px_32px_-12px_rgba(213,164,92,0.55)] hover:!bg-accent-hover sm:w-auto"
            >
              <Link href="/contact">
                <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                Wholesale Enquiry
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full border-white/30 text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <Link href="/products">
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>

          <motion.ul
            {...fade(0.4)}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-white/70"
            aria-label="Company highlights"
          >
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Family-owned business
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Trusted brands
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Personal wholesale service
            </li>
          </motion.ul>
        </div>

        {/* Visual band */}
        <motion.div {...fade(0.35)} className="relative mx-auto mt-14 max-w-6xl pb-28 lg:mt-16 lg:pb-32">
          <div className="relative overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/15 backdrop-blur-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {collage.map((item, i) => (
                <div
                  key={item.label}
                  className={`group relative aspect-[4/3] lg:aspect-[3/4] ${i > 0 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    priority={i === 0}
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-primary/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="border-t border-white/10 px-5 py-3 text-center text-xs leading-relaxed text-white/50">
              Placeholder imagery — genuine product photography pending business confirmation.
            </p>
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 rounded-xl border border-border-light bg-white p-5 text-center shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] sm:w-auto sm:min-w-[380px] sm:text-left">
            <p className="text-sm font-semibold text-text-primary">Ordering for your kitchen?</p>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              Tell us what you need — we confirm pricing and availability personally.
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Start an enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
