import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Certifications",
  description:
    "Black Optics products carry CE, UKCA, FCC, ETL, DLC Premium, SAA, CB Scheme and ISO 9001/14001 certifications.",
};

const groups = [
  {
    region: "Europe",
    certs: [
      { code: "CE", body: "Conformité Européenne · Self-declared compliance with EU directives." },
      { code: "UKCA", body: "UK Conformity Assessed · Post-Brexit equivalent to CE for the UK market." },
      { code: "RoHS", body: "Restriction of Hazardous Substances · 2011/65/EU directive." },
      { code: "ENEC", body: "European Norms Electrical Certification · Tested by Nemko / TÜV." },
      { code: "EMC", body: "Electromagnetic Compatibility · EN 55015 and EN 61547." },
    ],
  },
  {
    region: "North America",
    certs: [
      { code: "ETL Listed", body: "Intertek-certified to UL 1598, UL 8750 and CSA standards." },
      { code: "DLC Premium", body: "DesignLights Consortium Premium qualified for horticulture and commercial." },
      { code: "FCC Part 15", body: "Class B unintentional radiator compliance for commercial environments." },
      { code: "Energy Star", body: "Selected SKUs in our AR-PN and AR-DL families." },
    ],
  },
  {
    region: "Asia-Pacific",
    certs: [
      { code: "SAA", body: "Standards Australia · Approved for the Australian and NZ markets." },
      { code: "CCC", body: "China Compulsory Certificate for domestic Chinese deployment." },
      { code: "PSE", body: "Product Safety Electrical · Japanese market compliance." },
      { code: "KC", body: "Korea Certification for electrical equipment." },
    ],
  },
  {
    region: "International",
    certs: [
      { code: "CB Scheme", body: "IECEE Certification Body Scheme · multi-country reciprocal acceptance." },
      { code: "ISO 9001", body: "Quality management system, audited annually by SGS." },
      { code: "ISO 14001", body: "Environmental management system." },
      { code: "ISO 45001", body: "Occupational health and safety management system." },
    ],
  },
];

const reports = [
  { title: "LM-79", body: "Photometric measurement of solid-state lighting products." },
  { title: "LM-80", body: "Chip-level lumen maintenance measurements." },
  { title: "TM-21", body: "Lifetime projections derived from LM-80 data." },
  { title: "TM-30", body: "Color rendition method, including Rf and Rg metrics." },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance"
        accent="red"
        title={
          <>
            Certified for
            <br />
            every market
            <br />
            you sell into.
          </>
        }
        subtitle="Black Optics holds active certifications across the EU, UK, North America, Asia-Pacific and the CB Scheme. Test reports available under NDA."
      />

      <Section>
        <SectionHeading
          eyebrow="By region"
          title="One supplier. Every regulatory regime."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {groups.map((g) => (
            <div
              key={g.region}
              className="border border-white/5 bg-ink-950 p-8"
            >
              <div className="text-[11px] uppercase tracking-[0.22em] text-accent-400">
                {g.region}
              </div>
              <ul className="mt-6 space-y-5">
                {g.certs.map((c) => (
                  <li key={c.code} className="flex items-start gap-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-brand-blue" />
                    <div>
                      <div className="text-base font-semibold tracking-tight">
                        {c.code}
                      </div>
                      <p className="mt-1 text-sm text-bone-muted leading-relaxed">
                        {c.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow="Test reports"
          title="Photometry and lifetime — published, not estimated."
          subtitle="Every Black Optics SKU ships with IES files and supplementary test reports. We can share full reports under NDA."
        />
        <div className="mt-14 grid gap-px bg-white/5 border border-white/5 md:grid-cols-2 lg:grid-cols-4">
          {reports.map((r) => (
            <div key={r.title} className="bg-ink-950 p-8">
              <div className="font-mono text-xs text-accent-400">IES / IEC</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">
                {r.title}
              </div>
              <p className="mt-3 text-sm text-bone-muted leading-relaxed">
                {r.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
