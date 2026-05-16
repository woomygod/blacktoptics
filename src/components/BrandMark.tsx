import { cn } from "@/lib/cn";

export function BrandMark({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  // "dark" = use on dark backgrounds → the prism body is white;
  // "light" = use on light backgrounds → the prism body is black.
  const bodyColor = variant === "dark" ? "currentColor" : "#000";
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn("inline-block", className)}
    >
      <polygon points="0,4 50,50 0,96" fill={bodyColor} />
      <polygon points="100,4 50,50 100,35" fill="#ED1C24" />
      <polygon points="100,35 50,50 100,65" fill="#00A651" />
      <polygon points="100,65 50,50 100,96" fill="#00AEEF" />
    </svg>
  );
}

export function BrandLockup({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const textColor = variant === "dark" ? "text-white" : "text-black";
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <BrandMark className={cn("h-7 w-7", textColor)} variant={variant} />
      <span
        className={cn(
          "font-semibold tracking-[0.08em] text-base uppercase leading-none",
          textColor
        )}
      >
        Black<span className="mx-1.5 opacity-40">·</span>Optics
      </span>
    </div>
  );
}
