"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden min-h-[92vh] flex items-center">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[640px] w-[640px] rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-bone-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
          Founded {site.founded} · Shenzhen, China
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-semibold leading-[0.98] tracking-tightest text-balance max-w-5xl"
        >
          Engineering Light
          <br />
          for a <span className="text-accent">Growing</span> World.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-bone-muted leading-relaxed"
        >
          High-performance LED systems for architectural illumination and
          horticultural growth. From luminous façades in Dubai to vertical
          farms in Rotterdam — designed and manufactured in Shenzhen, shipped
          to 80+ countries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/products/lighting"
            className="group inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-accent-400 transition glow-red"
          >
            Explore Products
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white/5 transition"
          >
            Request OEM Quote
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border-y border-white/5"
        >
          {[
            { v: site.stats.countries, l: "Countries Served" },
            { v: site.stats.annualOutput, l: "Annual Units Shipped" },
            { v: site.stats.rdEngineers, l: "R&D Engineers" },
            { v: site.stats.factoryArea, l: "Manufacturing Floor" },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-ink-950 px-5 py-6 md:py-8"
            >
              <div className="text-3xl md:text-4xl font-semibold tracking-tightest text-white">
                {s.v}
              </div>
              <div className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-bone-muted">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
