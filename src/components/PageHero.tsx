import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  accent = "red",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  accent?: "red" | "blue" | "green";
}) {
  const glow =
    accent === "blue"
      ? "bg-brand-blue/15"
      : accent === "green"
      ? "bg-brand-green/15"
      : "bg-accent/15";
  const line =
    accent === "blue"
      ? "bg-brand-blue"
      : accent === "green"
      ? "bg-brand-green"
      : "bg-accent";
  const textAccent =
    accent === "blue"
      ? "text-brand-blue"
      : accent === "green"
      ? "text-brand-green"
      : "text-accent-400";

  return (
    <section className="relative isolate overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div
        className={cn(
          "absolute -top-32 left-1/3 h-[480px] w-[480px] rounded-full blur-3xl",
          glow
        )}
      />
      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-20">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]">
          <span className={cn("h-px w-6", line)} />
          <span className={textAccent}>{eyebrow}</span>
        </div>
        <h1 className="mt-5 max-w-4xl text-5xl md:text-7xl font-semibold tracking-tightest text-balance leading-[1.02]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-7 max-w-2xl text-lg text-bone-muted leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
