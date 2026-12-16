/**
 * Logotipo oficial [A_] — Andrish Experience.
 * Reglas estrictas:
 * - Corchetes rectos a 90 grados en #F2EFE9
 * - Guion bajo `_` exclusivamente en #F04A1A
 * - Lockup: [A_] arriba + ANDRISH (Sans bold uppercase) + experience. (Serif italic lowercase con punto) + CYBERSECURITY & TECH (Sans uppercase tracking amplio)
 * - Sin redondear, deformar ni añadir adornos extra.
 */
export function BrandMonogram({ size = "md", className = "", decorative = false }) {
  const sizes = {
    sm: "h-7 w-auto",
    md: "h-10 w-auto",
    lg: "h-14 w-auto",
  };

  return (
    <svg
      viewBox="0 0 116 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : "[A_]"}
      className={`${sizes[size] ?? sizes.md} shrink-0 select-none ${className}`}
      shapeRendering="crispEdges"
    >
      {/* Corchete izquierdo [ a 90° */}
      <path
        d="M22 6 H6 V70 H22"
        stroke="#F2EFE9"
        strokeWidth="6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Letra A geométrica angular */}
      <path
        d="M27 59 L46 15 H55 L74 59 M34 45 H67"
        stroke="#F2EFE9"
        strokeWidth="6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Guion bajo _ estrictamente en #F04A1A */}
      <rect x="76" y="53" width="18" height="6" fill="#F04A1A" />
      {/* Corchete derecho ] a 90° */}
      <path
        d="M94 6 H110 V70 H94"
        stroke="#F2EFE9"
        strokeWidth="6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = "monogram",
  size = "md",
  className = "",
  decorative = false,
}) {
  if (variant === "monogram") {
    return <BrandMonogram size={size} className={className} decorative={decorative} />;
  }

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <BrandMonogram size={size === "lg" ? "lg" : "md"} className="mb-3" decorative={decorative} />
      <div className="flex flex-col leading-none">
        <span className="font-display text-2xl font-bold uppercase tracking-[0.14em] text-[#F2EFE9] sm:text-3xl">
          ANDRISH
        </span>
        <span className="font-serif text-3xl italic font-normal lowercase leading-[0.95] text-[#F2EFE9] sm:text-4xl">
          experience.
        </span>
        <span className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#8C8984] sm:text-[11px]">
          CYBERSECURITY &amp; TECH
        </span>
      </div>
    </div>
  );
}
