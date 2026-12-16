import PaperGrain from "@/components/ui/PaperGrain";

const VARIANT_GLOW = {
  store:
    "radial-gradient(ellipse 68% 44% at 50% 0%, rgba(232, 173, 21, 0.055) 0%, rgba(217, 43, 43, 0.04) 42%, transparent 74%)",
  lab: "radial-gradient(ellipse 68% 44% at 50% 0%, rgba(240, 74, 26, 0.06) 0%, rgba(232, 173, 21, 0.03) 45%, transparent 74%)",
};

const BLUEPRINT_GRID_STYLE = {
  backgroundImage:
    "linear-gradient(to right, rgba(242, 239, 233, 0.035) 1px, transparent 1px), " +
    "linear-gradient(to bottom, rgba(242, 239, 233, 0.035) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage:
    "radial-gradient(ellipse 85% 70% at 50% 18%, #000 35%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 85% 70% at 50% 18%, #000 35%, transparent 100%)",
};

/**
 * Fondo base Cyber-Analog reutilizable (100% CSS puro + PaperGrain).
 * Cero WebGL, cero impacto en LCP y sin scripts de terceros.
 */
export default function CyberAnalogBg({ variant = "store" }) {
  const glow = VARIANT_GLOW[variant] ?? VARIANT_GLOW.store;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden bg-[#0A0A0A]"
      >
        {/* 1. Cuadrícula técnica blueprint (1px cada 48px) difuminada hacia los bordes */}
        <div className="absolute inset-0" style={BLUEPRINT_GRID_STYLE} />

        {/* 2. Resplandor ambiental superior muy discreto (5% - 6% opacidad) */}
        <div
          className="absolute inset-x-0 top-0 h-[560px]"
          style={{ background: glow }}
        />

        {/* 3. Marcas de registro editoriales sutiles en esquinas superiores del hero */}
        <div className="mx-auto flex max-w-7xl justify-between px-4 pt-24 sm:px-8 sm:pt-28">
          <div className="relative h-6 w-6 border-t border-l border-[#262626]">
            <span className="absolute -top-[9px] -left-[5px] font-mono text-[10px] leading-none text-[#262626]">
              +
            </span>
          </div>
          <div className="relative h-6 w-6 border-t border-r border-[#262626]">
            <span className="absolute -top-[9px] -right-[5px] font-mono text-[10px] leading-none text-[#262626]">
              +
            </span>
          </div>
        </div>
      </div>

      {/* 4. Textura de grano analógico impreso */}
      <PaperGrain />
    </>
  );
}
