"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type Product = {
  series: string;
  name: string;
  image: string;
  spec: string;
  applications: string[];
  highlights: string[];
};

export function ProductGrid({
  products,
  accent = "red",
}: {
  products: Product[];
  accent?: "red" | "blue" | "green";
}) {
  const accentClass =
    accent === "blue"
      ? "text-brand-blue"
      : accent === "green"
      ? "text-brand-green"
      : "text-accent-400";

  return (
    <div className="grid gap-px bg-white/5 border border-white/5 md:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <motion.article
          key={p.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
          className="group bg-ink-950 flex flex-col"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={p.name}
              className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 bg-black/40 backdrop-blur px-2 py-1 rounded-sm">
              {p.series}
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
              <ArrowUpRight className="h-4 w-4 text-bone-muted group-hover:text-white transition" />
            </div>
            <div className={`mt-2 font-mono text-xs ${accentClass}`}>{p.spec}</div>
            <ul className="mt-4 space-y-1.5 text-xs text-bone-muted">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-bone-muted/50" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              {p.applications.map((a) => (
                <span
                  key={a}
                  className="text-[10px] uppercase tracking-[0.14em] text-bone-muted bg-white/[0.03] border border-white/5 px-2 py-1 rounded-sm"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
