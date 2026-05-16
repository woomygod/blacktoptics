"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Section";

const regions = [
  { name: "North America", countries: "USA · Canada · Mexico", share: "32%" },
  { name: "Europe", countries: "DE · UK · NL · FR · IT · ES · PL", share: "28%" },
  { name: "Asia-Pacific", countries: "JP · KR · AU · SG · TH · VN", share: "21%" },
  { name: "Middle East", countries: "UAE · KSA · QA · IL", share: "11%" },
  { name: "Latin America", countries: "BR · AR · CL · CO", share: "5%" },
  { name: "Africa", countries: "ZA · EG · NG · KE", share: "3%" },
];

const clients = [
  "Marriott",
  "IKEA",
  "Bosch",
  "Signify Partner",
  "Vertical Future",
  "Bayer CropScience",
  "ALDI",
  "Cosentino",
];

export function GlobalPresence() {
  return (
    <div>
      <SectionHeading
        eyebrow="Global Footprint"
        title="80+ countries. One supply chain."
        subtitle="Black Optics ships from Shenzhen to consolidated EU and US warehouses for lead times that compete with regional manufacturers."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 relative overflow-hidden rounded-sm border border-white/5 bg-ink-900 p-8 min-h-[420px]">
          <WorldDots />
          <div className="absolute bottom-6 left-8 right-8 flex items-end justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-bone-muted">
                Headquarters
              </div>
              <div className="mt-1 text-2xl font-semibold tracking-tight">
                Shenzhen · 深圳
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] uppercase tracking-[0.22em] text-bone-muted">
                Forward Stock
              </div>
              <div className="mt-1 text-sm text-bone">
                Rotterdam · Los Angeles · Dubai
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 grid gap-px bg-white/5 border border-white/5">
          {regions.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-ink-950 px-6 py-5 flex items-center justify-between"
            >
              <div>
                <div className="text-sm font-semibold">{r.name}</div>
                <div className="text-xs text-bone-muted mt-1">
                  {r.countries}
                </div>
              </div>
              <div className="font-mono text-accent-400 text-lg">{r.share}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 border-t border-white/5 pt-10">
        <div className="text-[11px] uppercase tracking-[0.22em] text-bone-muted mb-6">
          Trusted by buyers, integrators and growers worldwide
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {clients.map((c) => (
            <div
              key={c}
              className="bg-ink-950 px-5 py-7 text-center text-bone-muted text-sm tracking-wider"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorldDots() {
  // Stylized "world map" using a grid of small dots with highlighted nodes
  const cols = 32;
  const rows = 14;
  const highlights = new Set([
    "5,4", // North America
    "6,5",
    "7,4",
    "14,4", // Europe
    "15,5",
    "16,4",
    "20,7", // Middle East
    "23,6", // China / Shenzhen
    "24,7",
    "25,8", // SE Asia
    "27,11", // Australia
    "10,9", // South America
  ]);
  const accentNode = "23,6";

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gap: "6px",
          width: "92%",
          height: "70%",
        }}
      >
        {Array.from({ length: cols * rows }).map((_, idx) => {
          const x = idx % cols;
          const y = Math.floor(idx / cols);
          const key = `${x},${y}`;
          const isAccent = key === accentNode;
          const isHighlight = highlights.has(key);
          return (
            <span
              key={idx}
              className="rounded-full"
              style={{
                width: isAccent ? 9 : 3,
                height: isAccent ? 9 : 3,
                background: isAccent
                  ? "#c8102e"
                  : isHighlight
                  ? "rgba(255,255,255,0.55)"
                  : "rgba(255,255,255,0.08)",
                boxShadow: isAccent
                  ? "0 0 14px 4px rgba(200,16,46,0.6)"
                  : "none",
                margin: "auto",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
