"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Factory,
  Microscope,
  Globe2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SectionHeading } from "./Section";

const items = [
  {
    icon: Cpu,
    title: "Driver & Optics in-house",
    body: "Constant-current drivers and secondary optics designed and qualified inside our own electronics lab.",
  },
  {
    icon: Microscope,
    title: "Spectral Engineering",
    body: "Phosphor blends and binned chips selected for target CRI, R9, PPF and McAdam ellipse tolerance.",
  },
  {
    icon: Factory,
    title: "Vertical Manufacturing",
    body: "SMT through assembly, aging, IES photometry and pack-out in a single 65,000 m² campus.",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime Tested",
    body: "LM-80 chip data extended with TM-21 projections — published L80 ratings, not estimated.",
  },
  {
    icon: Zap,
    title: "Thermal Discipline",
    body: "Aluminum extrusions matched to die size keep junction temps below 85°C at rated drive current.",
  },
  {
    icon: Globe2,
    title: "Globally Compliant",
    body: "CE · UKCA · FCC · ETL · DLC Premium · SAA · CB Scheme — certified for every major market.",
  },
];

export function Capabilities() {
  return (
    <div>
      <SectionHeading
        eyebrow="Capabilities"
        title={
          <>
            From silicon to specification —
            <br className="hidden md:block" /> built under one roof.
          </>
        }
        subtitle="Vertical integration is how we hit the lifetime numbers and ship dates that distributed supply chains can't."
      />

      <div className="mt-16 grid gap-px bg-white/5 border border-white/5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative bg-ink-950 p-8 transition hover:bg-ink-900"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/10 bg-white/[0.02] text-accent-400 transition group-hover:border-accent/40 group-hover:bg-accent/10">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm text-bone-muted leading-relaxed">
              {item.body}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
