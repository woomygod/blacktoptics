import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Talk to a Black Optics sales engineer. We respond to all inquiries within 24 hours.",
};

const offices = [
  {
    region: "Headquarters · Shenzhen",
    address: site.contact.address,
    phone: "+86 755 0000 0000",
    email: "sales@blackoptics.com",
  },
  {
    region: "Europe · Rotterdam",
    address: "Waalhaven Z.z. 12, 3088 HH Rotterdam",
    phone: "+31 10 000 0000",
    email: "eu@blackoptics.com",
  },
  {
    region: "Americas · Los Angeles",
    address: "1900 E. 7th Street, Los Angeles, CA 90021",
    phone: "+1 213 000 0000",
    email: "americas@blackoptics.com",
  },
  {
    region: "Middle East · Dubai",
    address: "JAFZA One, Tower A, Jebel Ali Free Zone, Dubai",
    phone: "+971 4 000 0000",
    email: "mea@blackoptics.com",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        accent="red"
        title={
          <>
            Talk to a
            <br />
            sales <span className="text-accent">engineer.</span>
          </>
        }
        subtitle="Whether you're sourcing for a single project or planning an OEM program, our team responds within 24 hours — engineer to engineer."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-accent-400 mb-4">
              How to reach us
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tightest text-balance">
              Four offices, one team.
            </h2>
            <p className="mt-4 text-sm text-bone-muted leading-relaxed">
              Send the form on the right, or contact your regional office
              directly. Engineering questions are routed to the right specialist
              within an hour.
            </p>

            <div className="mt-10 grid gap-px bg-white/5 border border-white/5">
              {offices.map((o) => (
                <div key={o.region} className="bg-ink-950 p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone-muted">
                    {o.region}
                  </div>
                  <div className="mt-3 space-y-1.5 text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 flex-none text-brand-blue" />
                      <span className="text-bone">{o.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 flex-none text-brand-blue" />
                      <span className="text-bone-muted font-mono text-xs">
                        {o.phone}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 flex-none text-brand-blue" />
                      <span className="text-bone-muted font-mono text-xs">
                        {o.email}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-bone-muted">
              <Clock className="h-4 w-4 text-accent-400" />
              Average response time: <span className="font-mono text-white">3.2 hours</span>{" "}
              · 24h guarantee
            </div>
          </div>

          <div className="border border-white/5 bg-ink-950 p-8 md:p-10 rounded-sm">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
