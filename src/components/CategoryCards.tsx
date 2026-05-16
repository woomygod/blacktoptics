"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Sprout } from "lucide-react";
import { SectionHeading } from "./Section";

const categories = [
  {
    title: "Architectural & Commercial Lighting",
    href: "/products/lighting",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1545063328-c8e3faffa16f?auto=format&fit=crop&w=1600&q=80",
    blurb:
      "Tunable-white panels, downlights, linear systems and exterior wash luminaires for premium retail, hospitality and corporate spaces.",
    chips: ["CRI 95+", "0–10V / DALI / DT8", "L80 @ 60,000h"],
    accent: "from-[#00AEEF]/35 via-[#00AEEF]/10 to-transparent",
    accentBorder: "group-hover:border-[#00AEEF]/40",
  },
  {
    title: "Horticulture Grow Lights",
    href: "/products/horticulture",
    icon: Sprout,
    image:
      "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=1600&q=80",
    blurb:
      "Full-spectrum and tunable horticulture fixtures engineered for vertical farms, greenhouses and research facilities — maximum µmol/J efficacy.",
    chips: ["3.0 µmol/J", "PPF 2,400+", "IP66 · UL Wet"],
    accent: "from-[#00A651]/35 via-[#ED1C24]/15 to-transparent",
    accentBorder: "group-hover:border-[#00A651]/40",
  },
];

export function CategoryCards() {
  return (
    <div>
      <SectionHeading
        eyebrow="Two Disciplines · One Standard"
        title={
          <>
            Photonics for spaces people inhabit,
            <br className="hidden md:block" /> and plants that feed them.
          </>
        }
        subtitle="Black Optics serves two markets with the same obsession for spectral precision, thermal engineering and lifetime reliability."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {categories.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Link
              href={c.href}
              className="group relative block overflow-hidden rounded-sm border border-white/5 bg-ink-900 transition hover:border-white/15"
            >
              <div className="relative h-72 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/10" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${c.accent} mix-blend-screen opacity-60`}
                />
                <div className="absolute top-5 left-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-ink-950/70 backdrop-blur">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-balance">
                    {c.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-bone-muted transition group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-3 text-sm text-bone-muted leading-relaxed">
                  {c.blurb}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-bone-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
