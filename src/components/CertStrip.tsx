const certs = [
  "CE",
  "UKCA",
  "FCC",
  "RoHS",
  "ETL",
  "DLC Premium",
  "SAA",
  "CB Scheme",
  "ENEC",
  "ISO 9001",
  "ISO 14001",
  "LM-80",
];

export function CertStrip() {
  return (
    <section className="border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-bone-muted mb-4">
          <span className="h-px flex-1 bg-white/10" />
          Certified for global deployment
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
          {certs.map((c) => (
            <span
              key={c}
              className="font-mono text-xs text-bone-muted hover:text-white transition"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
