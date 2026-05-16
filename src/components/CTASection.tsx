"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-32 left-10 h-[300px] w-[300px] rounded-full bg-brand-blue/15 blur-3xl" />
      <div className="absolute -bottom-32 right-10 h-[300px] w-[300px] rounded-full bg-brand-green/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 py-28 md:py-36 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-semibold tracking-tightest text-balance"
        >
          Let&apos;s build a lighting program
          <br className="hidden md:block" /> at your scale.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-lg text-bone-muted max-w-2xl mx-auto leading-relaxed"
        >
          Whether you need 200 fixtures for a single project or an OEM program
          for a national rollout — our sales engineers respond within 24 hours.
        </motion.p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-accent-400 transition glow-red"
          >
            Talk to a Sales Engineer
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/technology"
            className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white/5 transition"
          >
            Inside the Technology
          </Link>
        </div>
      </div>
    </section>
  );
}
