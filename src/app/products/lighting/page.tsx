import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { ProductGrid, type Product } from "@/components/ProductGrid";
import { CTASection } from "@/components/CTASection";

export const metadata = {
  title: "Architectural & Commercial Lighting",
  description:
    "High-CRI LED luminaires for retail, hospitality, office and façade applications. Tunable-white, DALI / DT8 compatible.",
};

const products: Product[] = [
  {
    series: "AR-DL Series",
    name: "Recessed Downlights",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    spec: "8W–35W · 90+ CRI · 3000–5000K",
    applications: ["Retail", "Hotel", "Office"],
    highlights: [
      "Trimless and bezel options",
      "Anti-glare deep reflector (UGR<19)",
      "0–10V, DALI-2 and TRIAC drivers",
    ],
  },
  {
    series: "AR-LN Series",
    name: "Linear Recessed Profiles",
    image:
      "https://images.unsplash.com/photo-1545063328-c8e3faffa16f?auto=format&fit=crop&w=1200&q=80",
    spec: "12W/m · 95+ CRI · Tunable White",
    applications: ["Architecture", "Hospitality"],
    highlights: [
      "Continuous runs up to 24m without seam",
      "Aluminum extrusion with anodized finish",
      "Custom CCT bins (2700–6500K) on request",
    ],
  },
  {
    series: "AR-PN Series",
    name: "Backlit LED Panels",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    spec: "36W–60W · 600×600 / 600×1200",
    applications: ["Office", "Education", "Healthcare"],
    highlights: [
      "Even diffusion with backlit LGP",
      "Flicker <1% · TRIAC / DALI optional",
      "L80 lifetime @ 60,000 hours",
    ],
  },
  {
    series: "AR-TR Series",
    name: "Track Spotlights",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80",
    spec: "15W–45W · 95+ CRI · R9>80",
    applications: ["Retail", "Gallery", "Museum"],
    highlights: [
      "Interchangeable optics (15° / 24° / 38° / 60°)",
      "3-circuit and 48V magnetic compatible",
      "Beam-shaping accessories: snoot, honeycomb",
    ],
  },
  {
    series: "AR-HB Series",
    name: "High Bay Luminaires",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
    spec: "100W–240W · 170 lm/W",
    applications: ["Warehouse", "Industrial", "Logistics"],
    highlights: [
      "IP65 sealed driver compartment",
      "Optional microwave sensor + emergency",
      "5-year on-site replacement warranty",
    ],
  },
  {
    series: "AR-FW Series",
    name: "Exterior Wall Wash",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
    spec: "24W–72W · IP66 · DMX optional",
    applications: ["Façade", "Landscape", "Bridge"],
    highlights: [
      "Linear, asymmetric and grazing optics",
      "RGBW and tunable white versions",
      "Marine-grade powder coat housing",
    ],
  },
];

export default function LightingPage() {
  return (
    <>
      <PageHero
        eyebrow="Architectural · Commercial"
        accent="blue"
        title={
          <>
            Light that
            <br />
            specifiers
            <br />
            <span className="text-brand-blue">trust.</span>
          </>
        }
        subtitle="Six product families engineered for premium commercial and architectural projects. High CRI, tight color tolerance and serious driver electronics — every fixture."
      />

      <Section>
        <SectionHeading
          eyebrow="Product families"
          title="Built around the spec sheet."
          subtitle="Every Black Optics fixture publishes full IES files, LM-80 data and TM-21 lifetime projections. No round numbers — real measurements."
        />
        <div className="mt-14">
          <ProductGrid products={products} accent="blue" />
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <SectionHeading
              eyebrow="Performance Standards"
              title="Specified, not estimated."
            />
          </div>
          <div className="grid gap-px bg-white/5 border border-white/5">
            {[
              ["CRI / TM-30 Rf", "90+ standard · 95+ on request"],
              ["R9 (saturated red)", ">80"],
              ["McAdam Ellipse", "≤3 SDCM"],
              ["Flicker (PstLM / SVM)", "<1% / <0.4"],
              ["Power factor", ">0.95 @ full load"],
              ["Driver lifetime", "L70 @ 50,000 h @ Ta 25°C"],
              ["Warranty", "5 years standard, 7 on linear"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="bg-ink-950 px-6 py-4 flex items-center justify-between"
              >
                <span className="text-sm text-bone-muted">{k}</span>
                <span className="font-mono text-sm text-white">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
