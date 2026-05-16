import Link from "next/link";
import { site } from "@/lib/site";
import { BrandMark } from "./BrandMark";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Architectural Lighting", href: "/products/lighting" },
      { label: "Horticulture Grow Lights", href: "/products/horticulture" },
      { label: "OEM / ODM", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Technology", href: "/technology" },
      { label: "Certifications", href: "/certifications" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Sales Inquiry", href: "/contact" },
      { label: "Distributors", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMark className="h-8 w-8 text-white" />
              <div className="text-base font-semibold uppercase tracking-[0.14em]">
                Black<span className="mx-1 opacity-40">·</span>Optics
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm text-bone-muted leading-relaxed">
              {site.description}
            </p>
            <div className="mt-6 space-y-1.5 text-xs text-bone-muted">
              <div>{site.contact.address}</div>
              <div>{site.contact.phone}</div>
              <div>{site.contact.email}</div>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-bone-muted hover:text-white transition"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-bone-muted">
          <div>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <span>ISO 9001 · ISO 14001</span>
            <span>CE · RoHS · FCC · ETL · DLC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
