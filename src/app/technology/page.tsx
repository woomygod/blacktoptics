import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import {
  Cpu,
  Wrench,
  Layers,
  Thermometer,
  Atom,
  Network,
} from "lucide-react";

export const metadata = {
  title: "Technology",
  description:
    "Inside Black Optics: optical design, driver electronics, thermal engineering and spectral tuning under one roof in Shenzhen.",
};

const pillars = [
  {
    icon: Atom,
    title: "Phosphor & Binning Lab",
    body: "We co-develop phosphor mixes with our chip suppliers and bin every reel at 2 SDCM before SMT. The result: lot-to-lot color consistency you can install side-by-side.",
  },
  {
    icon: Layers,
    title: "Secondary Optics",
    body: "TIR and reflector optics designed in-house with Zemax, prototyped on a 5-axis CNC, and qualified against IES file targets within ±3% tolerance.",
  },
  {
    icon: Cpu,
    title: "Driver Electronics",
    body: "Constant-current drivers from 8W to 320W, designed by our 24-person electronics team. Surge protection 6kV/4kA standard, flicker <1% by design.",
  },
  {
    icon: Thermometer,
    title: "Thermal Engineering",
    body: "FEA-modeled aluminum extrusions matched to die size. Continuous junction temperature ≤85°C at rated drive — verified in our 8-chamber thermal lab.",
  },
  {
    icon: Wrench,
    title: "Test & Photometry",
    body: "Two LM-79 integrating spheres, one goniophotometer (Type C), and a high-rep aging cabinet for accelerated lifetime sampling.",
  },
  {
    icon: Network,
    title: "Controls Ecosystem",
    body: "0–10V, DALI-2, Casambi, Bluetooth Mesh, DMX-512, Zigbee and Matter. Our own gateway firmware is updated quarterly with security patches.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        accent="red"
        title={
          <>
            Six disciplines.
            <br />
            One Photonic <span className="text-accent">stack.</span>
          </>
        }
        subtitle="Black Optics is structured around the physics of light. From phosphor mix to driver firmware, every layer of the product is engineered by people who specialise in just that layer."
      />

      <Section>
        <div className="grid gap-px bg-white/5 border border-white/5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="bg-ink-950 p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/10 bg-white/[0.02] text-accent-400">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-bone-muted leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow="R&D in numbers"
          title="A standing engineering investment."
          subtitle="Roughly 6.5% of revenue goes into R&D each year. The compounding shows up in our spec sheets."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { v: "180+", l: "R&D engineers" },
            { v: "42", l: "Patents granted" },
            { v: "6.5%", l: "of revenue invested in R&D" },
            { v: "8", l: "Thermal aging chambers" },
          ].map((s) => (
            <div
              key={s.l}
              className="border border-white/5 bg-ink-950 p-6 rounded-sm"
            >
              <div className="text-4xl font-semibold tracking-tightest text-white">
                {s.v}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-bone-muted">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="The Black Optics method"
          title="Designed, modeled, measured, shipped."
        />

        <div className="mt-14 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 md:left-1/2" />
          {[
            {
              n: "01",
              t: "Specification",
              b: "Customer brief converted into a measurable spec sheet: PPF, CRI, beam angle, lifetime, certifications and unit-economics targets.",
            },
            {
              n: "02",
              t: "Optical & Electrical Design",
              b: "Zemax / LightTools simulations, Altium board layout. We pre-qualify chip and driver pairings against the spec before tooling.",
            },
            {
              n: "03",
              t: "Prototype & Photometry",
              b: "Small-batch CNC prototypes; LM-79 measurement before any tooling investment. Customer-approved photometry sign-off.",
            },
            {
              n: "04",
              t: "Production Validation",
              b: "First-article inspection, accelerated aging (1,000 h sample) and full LM-80 chip data correlation.",
            },
            {
              n: "05",
              t: "Volume & Shipment",
              b: "DDP options to EU and US warehouses. Serialised QR codes for traceability and 5-year warranty management.",
            },
          ].map((s, i) => (
            <div
              key={s.n}
              className={`relative grid gap-6 md:grid-cols-2 mb-12 ${
                i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              <div className="pl-16 md:pl-0 md:px-10">
                <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 mt-1 h-6 w-6 rounded-full border-2 border-accent bg-ink-950" />
                <div className="font-mono text-xs text-accent-400">{s.n}</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {s.t}
                </h3>
                <p className="mt-3 text-sm text-bone-muted leading-relaxed max-w-md">
                  {s.b}
                </p>
              </div>
              <div />
            </div>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
