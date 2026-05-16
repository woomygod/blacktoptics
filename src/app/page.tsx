import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { CategoryCards } from "@/components/CategoryCards";
import { Capabilities } from "@/components/Capabilities";
import { GlobalPresence } from "@/components/GlobalPresence";
import { CTASection } from "@/components/CTASection";
import { CertStrip } from "@/components/CertStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CertStrip />
      <Section>
        <CategoryCards />
      </Section>
      <Section className="bg-ink-900/40">
        <Capabilities />
      </Section>
      <Section>
        <GlobalPresence />
      </Section>
      <CTASection />
    </>
  );
}
