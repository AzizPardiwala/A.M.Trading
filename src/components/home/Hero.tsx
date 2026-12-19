"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion, useReducedMotion } from "framer-motion";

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
    <section className="relative py-24 lg:py-32 overflow-hidden" aria-labelledby="hero-heading">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_1px_at_1px_1px,rgba(0,0,0,0.04)_50%,transparent_50%)] bg-[size:20px_20px] opacity-30" />

      {/* Decorative elements */}
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-32 bottom-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />

      {/* Subtle top accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <Container size="xl">
        <div className="relative mx-auto max-w-4xl pt-8 text-center lg:pt-16">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-primary backdrop-blur-sm"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            Premium ingredients for professional kitchens
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...fade(0.1)}
            className="mt-8 font-display text-5xl font-semibold leading-[1.08] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl"
          >
            Premium ingredients
            <br />
            for <span className="text-primary">professional kitchens</span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-6 mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 lg:text-xl"
          >
            Syrups, dairy, cheese, sauces, frozen foods and bakery ingredients —
            supplied with personal service to bakeries, cafés, restaurants,
            hotels and caterers.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              asChild
              className="w-full sm:w-auto"
            >
              <Link href="/contact">
                Wholesale Enquiry
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full sm:w-auto border-primary/30 text-primary hover:bg-primary/5 hover:border-primary"
            >
              <Link href="/products">
                Explore Products
                <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>

          {/* Trust indicators & Stats */}
          <motion.div {...fade(0.35)} className="relative mx-auto mt-16 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
              <div className="md:col-span-3 lg:col-span-3">
                <div className="rounded-2xl bg-white/80 ring-1 ring-gray-100 backdrop-blur-sm p-6 lg:p-8 shadow-sm">
                  <h3 className="font-display text-xl font-semibold text-gray-900 mb-4">
                    What we supply
                  </h3>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🍯</span> Syrups & Crushes
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🥛</span> Cream & Dairy
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🧀</span> Cheese
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🍅</span> Sauces
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">❄️</span> Frozen Foods
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🍞</span> Bakery Ingredients
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🧈</span> Ghee & Fats
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
                      <span aria-hidden="true">🍰</span> Fondant & Decor
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-center lg:text-left text-xs leading-relaxed text-gray-500">
                  Placeholder imagery — genuine product photography pending business confirmation.
                </p>
              </div>

              <div className="lg:col-span-2">
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white ring-1 ring-gray-100 p-6 text-center shadow-sm">
                    <div className="text-4xl lg:text-5xl font-display font-bold text-primary">50+</div>
                    <div className="mt-1 text-sm text-gray-600">Premium Products</div>
                  </div>
                  <div className="rounded-2xl bg-white ring-1 ring-gray-100 p-6 text-center shadow-sm">
                    <div className="text-4xl lg:text-5xl font-display font-bold text-primary">250+</div>
                    <div className="mt-1 text-sm text-gray-600">Active Clients</div>
                  </div>
                  <div className="rounded-2xl bg-white ring-1 ring-gray-100 p-6 text-center shadow-sm">
                    <div className="text-4xl lg:text-5xl font-display font-bold text-primary">15+</div>
                    <div className="mt-1 text-sm text-gray-600">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div {...fade(0.4)} className="relative mt-14">
            <div className="flex justify-center">
              <div className="rounded-2xl bg-gradient-to-br from-primary via-primary/95 to-primary p-6 lg:p-8 text-center shadow-[0_24px_48px_-16px_rgba(20,37,29,0.3)] sm:max-w-md sm:mx-auto sm:text-left">
                <p className="text-sm font-semibold text-white/95">Ordering for your kitchen?</p>
                <p className="mt-1 text-sm leading-relaxed text-white/85">
                  Tell us what you need — we confirm pricing and availability personally.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                >
                  Start an enquiry <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}