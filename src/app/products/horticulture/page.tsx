import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { ProductGrid, type Product } from "@/components/ProductGrid";
import { CTASection } from "@/components/CTASection";

export const metadata = {
  title: "Horticulture Grow Lights",
  description:
    "Full-spectrum and tunable LED grow lights for vertical farms, greenhouses and research. Industry-leading µmol/J efficacy.",
};

const products: Product[] = [
  {
    series: "HO-VF Series",
    name: "Vertical Farm Bar",
    image:
      "https://images.unsplash.com/photo-1620857435775-69d18f6a3d18?auto=format&fit=crop&w=1200&q=80",
    spec: "320W · PPF 960 · 3.0 µmol/J",
    applications: ["Vertical Farm", "Indoor"],
    highlights: [
      "Low-profile aluminum bar (38mm tall)",
      "Optimized canopy uniformity (>0.85)",
      "Passive cooling — no fans, no noise",
    ],
  },
  {
    series: "HO-TB Series",
    name: "Top-Lighting Bar",
    image:
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1200&q=80",
    spec: "640W · PPF 1,920 · IP66",
    applications: ["Greenhouse", "Commercial"],
    highlights: [
      "Linear bar for high-bay greenhouses",
      "Daisy-chain wiring up to 12 units",
      "Bypass diode for hail / impact resilience",
    ],
  },
  {
    series: "HO-FS Series",
    name: "Full-Spectrum Foldable",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    spec: "720W · PPF 2,160 · 2.95 µmol/J",
    applications: ["Cultivation", "Mother Room"],
    highlights: [
      "Foldable arms for crate shipping",
      "Tool-free installation in <60 seconds",
      "Independent dimming (0–10V / RJ14)",
    ],
  },
  {
    series: "HO-TN Series",
    name: "Tunable Spectrum",
    image:
      "https://images.unsplash.com/photo-1530092285049-1c42085fd395?auto=format&fit=crop&w=1200&q=80",
    spec: "4-channel · R / FR / B / Warm",
    applications: ["Research", "Phenotyping"],
    highlights: [
      "Independent channel control via DALI",
      "Photoperiod and DLI scheduling onboard",
      "Designed with university research partners",
    ],
  },
  {
    series: "HO-SI Series",
    name: "Inter-canopy Sticks",
    image:
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80",
    spec: "100W · 2.9 µmol/J · IP66",
    applications: ["Tomato", "Cucumber", "Cannabis"],
    highlights: [
      "Slim profile for between-plant placement",
      "Wide 270° emission angle",
      "Sealed IP66 connector — washable",
    ],
  },
  {
    series: "HO-UV Series",
    name: "UV/IR Supplement",
    image:
      "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?auto=format&fit=crop&w=1200&q=80",
    spec: "UV-A 385nm · FR 730nm",
    applications: ["Finishing", "Trichome Development"],
    highlights: [
      "Programmable pre-harvest profiles",
      "Photochemical-grade quartz lens",
      "Plug-and-play with HO-VF mounting",
    ],
  },
];

const spectra = [
  { label: "Blue · 450nm", color: "bg-brand-blue", pct: "18%" },
  { label: "Green · 530nm", color: "bg-brand-green", pct: "12%" },
  { label: "Red · 660nm", color: "bg-brand-red", pct: "55%" },
  { label: "Far Red · 730nm", color: "bg-red-900", pct: "10%" },
  { label: "UV-A · 385nm", color: "bg-purple-500", pct: "5%" },
];

export default function HorticulturePage() {
  return (
    <>
      <PageHero
        eyebrow="Horticulture · Plant Science"
        accent="green"
        title={
          <>
            Light tuned to
            <br />
            <span className="text-brand-green">photosynthesis.</span>
          </>
        }
        subtitle="Six families covering top-lighting, inter-canopy, vertical farms and research applications. Spectrum recipes designed with university phytotron data."
      />

      <Section>
        <SectionHeading
          eyebrow="Spectrum Engineering"
          title="Every photon does work."
          subtitle="Our default Black Optics M-Spectrum delivers the PAR ratio most cultivars respond to. For research and crop-specific recipes, we tune the channels to your DLI target."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-5 items-center">
          <div className="lg:col-span-2 space-y-3">
            {spectra.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-sm ${s.color}`} />
                <span className="text-sm text-bone w-44">{s.label}</span>
                <span className="font-mono text-xs text-bone-muted">
                  {s.pct}
                </span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3 relative h-64 rounded-sm border border-white/5 bg-ink-900 overflow-hidden">
            {/* Spectrum bar visualization */}
            <div className="absolute inset-0 flex">
              <div className="h-full flex-1 bg-gradient-to-r from-purple-700/40 via-brand-blue/60 to-brand-green/40" />
              <div className="h-full flex-1 bg-gradient-to-r from-brand-green/40 via-yellow-500/30 to-orange-500/40" />
              <div className="h-full flex-1 bg-gradient-to-r from-orange-500/50 via-brand-red/80 to-red-900/60" />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex justify-between font-mono text-[10px] text-bone-muted">
              <span>380nm</span>
              <span>500</span>
              <span>600</span>
              <span>700</span>
              <span>780nm</span>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow="Product families"
          title="Six fixtures. Every cultivation model."
        />
        <div className="mt-14">
          <ProductGrid products={products} accent="green" />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            {
              k: "3.0",
              u: "µmol/J",
              l: "Top-of-class photon efficacy across the HO range.",
            },
            {
              k: "0.85+",
              u: "Uniformity",
              l: "Canopy uniformity across a 1.2m × 2.4m typical rack.",
            },
            {
              k: "5yr",
              u: "Warranty",
              l: "Five-year on-fixture warranty, replacement parts in stock.",
            },
          ].map((s) => (
            <div
              key={s.u}
              className="border border-white/5 bg-ink-950 p-8 rounded-sm"
            >
              <div className="flex items-baseline gap-2">
                <div className="text-5xl font-semibold tracking-tightest text-brand-green">
                  {s.k}
                </div>
                <div className="text-sm text-bone-muted font-mono">{s.u}</div>
              </div>
              <p className="mt-4 text-sm text-bone-muted leading-relaxed">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
