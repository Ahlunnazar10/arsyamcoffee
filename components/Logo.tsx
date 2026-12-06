import Link from "next/link";

type LogoProps = {
  variant?: "dark" | "light";
  size?: "md" | "lg";
  showTagline?: boolean;
};

export default function Logo({
  variant = "dark",
  size = "md",
  showTagline = false,
}: LogoProps) {
  const color = variant === "dark" ? "text-forest" : "text-cream";
  const subColor =
    variant === "dark" ? "text-gold-dark" : "text-gold";
  const emSize = size === "lg" ? "text-3xl" : "text-2xl";

  return (
    <Link href="/" className="flex items-center gap-2.5">
      <LogoMark variant={variant} />
      <div>
        <span
          className={`serif ${emSize} font-bold tracking-wide ${color}`}
        >
          ARSYAM
        </span>
        {showTagline ? (
          <p className={`text-[0.55rem] tracking-[0.22em] uppercase ${subColor}`}>
            Nusantara Sejahtera
          </p>
        ) : (
          <div className="mt-0.5 flex items-center gap-1">
            <span className="block h-px w-3 bg-gold" />
            <span className={`text-[0.55rem] tracking-[0.18em] uppercase ${subColor}`}>
              Nusantara Sejahtera
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

export function LogoMark({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const c = variant === "dark" ? "text-forest" : "text-cream";
  const g = variant === "dark" ? "text-gold-dark" : "text-gold";
  return (
    <svg
      className={`${c} h-9 w-9`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect x="20" y="2" width="0" height="36" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="20" width="36" height="0" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="10"
        y="10"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(45 20 20)"
      />
      <path
        d="M20 8 L24 16 L20 24 L16 16 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M20 16 L26 20 L20 24 L14 20 Z"
        fill="currentColor"
        className={g}
        opacity="0.7"
      />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" className={g} />
      <path d="M8 12 L12 20 L8 28" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M32 12 L28 20 L32 28" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
