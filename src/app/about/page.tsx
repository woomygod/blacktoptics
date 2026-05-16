import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description:
    "Founded 2011 in Shenzhen, Black Optics designs and manufactures LED systems shipped to 80+ countries.",
};

const timeline = [
  { year: "2011", t: "Founded in Shenzhen", b: "Three engineers from the Shenzhen photonics industry start Black Optics with a focus on high-CRI commercial downlights." },
  { year: "2014", t: "First OEM program", b: "Begin manufacturing for European specifier brands. Move into a 12,000 m² facility in Guangming." },
  { year: "2017", t: "Horticulture division launches", b: "Spin up the Horticulture product line with research partners at Wageningen and Nanjing Agricultural University." },
  { year: "2019", t: "DLC Premium certified", b: "First HO-VF vertical farm bar receives DLC Premium qualification — opens the US horticulture market." },
  { year: "2021", t: "65,000 m² campus", b: "Move into a unified manufacturing + R&D campus with eight SMT lines and in-house photometry lab." },
  { year: "2023", t: "Forward warehouses", b: "Open consolidated DDP warehouses in Rotterdam, Los Angeles and Dubai for sub-2-week lead times." },
  { year: "2025", t: "80 countries", b: "Crossed the 80-country mark with combined annual output of 52 million units." },
];

const leadership = [
  { name: "Wei Chen", title: "Founder & CEO", note: "20+ years in commercial LED, ex-Foshan Lighting" },
  { name: "Dr. Jia Liu", title: "Chief Scientist", note: "PhD Optics, Tsinghua. Leads spectrum engineering." },
  { name: "Marco Bianchi", title: "VP Europe", note: "Based in Milan. 15 years in European lighting distribution." },
  { name: "Sarah Park", title: "VP Americas", note: "Based in Los Angeles. Former DLC certifier." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Black Optics"
        accent="red"
        title={
          <>
            14 years engineering
            <br />
            <span className="text-accent">light</span> at industrial scale.
          </>
        }
        subtitle={`${site.legalName} is a Shenzhen-headquartered manufacturer of LED systems for architectural and horticultural applications, shipped to 80+ countries.`}
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-2 items-start">
          <div>
            <SectionHeading
              eyebrow="Our mission"
              title="Light that performs, lasts, and matches the spec sheet."
            />
            <p className="mt-8 text-base text-bone-muted leading-relaxed">
              The LED industry is full of fixtures that look the part on paper
              and disappoint in the field. Black Optics was founded on the
              opposite premise: every published number is independently
              verified, every lot is binned, every chip carries LM-80 data we
              can trace back to the supplier.
            </p>
            <p className="mt-4 text-base text-bone-muted leading-relaxed">
              We don&apos;t outsource the things that matter. Optics, drivers,
              firmware, photometry and aging all happen inside one campus in
              Shenzhen — because vertical integration is how lifetime claims
              actually become true.
            </p>
          </div>

          <div className="grid gap-px bg-white/5 border border-white/5">
            {[
              ["Founded", `${site.founded} · Shenzhen, China`],
              ["Headcount", "1,200+ (180 in R&D)"],
              ["Annual output", `${site.stats.annualOutput} units`],
              ["Manufacturing", "65,000 m² unified campus"],
              ["Markets", `${site.stats.countries} countries`],
              ["Quality system", "ISO 9001 · ISO 14001 · ISO 45001"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="bg-ink-950 px-6 py-4 flex items-center justify-between"
              >
                <span className="text-sm text-bone-muted uppercase tracking-wider text-[11px]">
                  {k}
                </span>
                <span className="font-mono text-sm text-white">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow="Timeline"
          title="A focused trajectory."
          subtitle="Black Optics has grown from three engineers to 1,200 people — without changing what it makes or why."
        />
        <div className="mt-16 grid gap-px bg-white/5 border border-white/5">
          {timeline.map((t) => (
            <div
              key={t.year}
              className="bg-ink-950 px-6 py-6 md:px-10 md:py-7 grid gap-3 md:grid-cols-[120px_1fr] md:items-start"
            >
              <div className="font-mono text-2xl text-accent-400">{t.year}</div>
              <div>
                <div className="text-lg font-semibold tracking-tight">
                  {t.t}
                </div>
                <p className="mt-1.5 text-sm text-bone-muted leading-relaxed max-w-3xl">
                  {t.b}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Leadership"
          title="Engineering-led from the top."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {leadership.map((p) => (
            <div
              key={p.name}
              className="border border-white/5 bg-ink-950 p-6 rounded-sm"
            >
              <div className="aspect-square rounded-sm bg-gradient-to-br from-ink-800 to-ink-700 mb-5 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tracking-tightest text-white/30">
                  {p.name.split(" ").map((s) => s[0]).join("")}
                </div>
              </div>
              <div className="text-base font-semibold tracking-tight">
                {p.name}
              </div>
              <div className="mt-1 text-xs text-accent-400 uppercase tracking-wider">
                {p.title}
              </div>
              <p className="mt-3 text-xs text-bone-muted leading-relaxed">
                {p.note}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
