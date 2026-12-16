"use client";

import { ArrowDownRight, Calendar, Terminal } from "lucide-react";
import DecodeText from "@/components/ui/DecodeText";
import MagneticButton from "@/components/ui/MagneticButton";
import BrandLogo from "@/components/ui/BrandLogo";
import { lenisRef } from "@/lib/scrollState";
import { useSfx } from "@/components/providers/SfxProvider";

const DISCIPLINES = [
  { code: "01", label: "IA & AUTOMATIZACIÓN", detail: "Agentes code-driven & pipelines" },
  { code: "02", label: "CIBERSEGURIDAD & OSINT", detail: "Superficie de ataque & inteligencia" },
  { code: "03", label: "AUDIOVISUAL & WEB", detail: "VSLs, edición y sistemas Next.js" },
];

export default function Hero() {
  const { playClick, playTick } = useSfx();

  function scrollToSection(primaryId, fallbackId) {
    playClick();
    const target =
      document.getElementById(primaryId) ||
      (fallbackId ? document.getElementById(fallbackId) : null);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full scroll-mt-24 flex-col justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Barra superior de metadatos estilo dossier técnico */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border border-hairline bg-[#0A0A0A]/85 px-4 py-2.5 backdrop-blur-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A39F98]">
            <DecodeText
              text="// SYS.00 — EDITORIAL TECH CYBER-ANALOG"
              delay={180}
              duration={650}
            />
          </p>

          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="hidden text-[#A39F98] sm:inline">
              HANDLE: <strong className="font-medium text-[#F2EFE9]">@AndrishExperience</strong>
            </span>
            <span className="flex items-center gap-2 text-[#F2EFE9]">
              <span aria-hidden="true" className="h-2 w-2 bg-vermilion animate-vermilion-cursor" />
              STATUS: ONLINE
            </span>
          </div>
        </div>

        {/* Grid asimétrico estilo snapblocks.site */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Bloque izquierdo: Manifiesto tipográfico de alto contraste */}
          <div className="flex flex-col justify-between border border-hairline bg-[#0A0A0A]/85 p-6 backdrop-blur-sm sm:p-10 lg:col-span-8">
            <div>
              <div className="mb-6 inline-flex items-center gap-3 border border-hairline bg-[#141414] px-3 py-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-crimson" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2EFE9]">
                  ANDRISH LANDAU // CYBERSECURITY · AI · VISUALS
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,6.4vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#F2EFE9]">
                Arquitectura{" "}
                <span className="font-serif font-normal italic text-mustard">
                  segura,
                </span>
                <br />
                automatización{" "}
                <span className="font-serif font-normal italic text-[#F2EFE9]">
                  radical
                </span>
                <br />
                <span className="text-crimson">&amp;</span> narrativa{" "}
                <span className="font-serif font-normal italic text-mustard">
                  visual.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-[1rem] leading-relaxed text-[#A39F98] sm:text-lg">
                Ingeniero de Ciberseguridad, constructor de{" "}
                <span className="text-[#F2EFE9]">agentes de IA orientados a código</span>{" "}
                y especialista en{" "}
                <span className="text-[#F2EFE9]">postproducción audiovisual</span>.
                Construyo sistemas auditables desde la infraestructura hasta la pantalla.
              </p>
            </div>

            {/* CTAs estrictamente angulares (0px / 2px) */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => scrollToSection("proyectos", "ciberseguridad")}
                onMouseEnter={() => playTick()}
                className="inline-flex items-center gap-2.5 bg-mustard px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
              >
                Explorar Proyectos
                <ArrowDownRight size={16} />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection("herramientas-ia")}
                onMouseEnter={() => playTick()}
                className="inline-flex items-center gap-2.5 border border-hairline bg-[#111111] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-vermilion hover:text-vermilion"
              >
                <Terminal size={15} className="text-vermilion" />
                Asistente IA (Groq)
              </MagneticButton>

              <a
                href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar llamada en Google Calendar (abre en nueva pestaña)"
                onClick={() => playClick()}
                onMouseEnter={() => playTick()}
                className="inline-flex items-center gap-2 border border-hairline bg-transparent px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98] transition-colors hover:border-mustard hover:text-mustard"
              >
                <Calendar size={14} aria-hidden="true" />
                Agendar Llamada
              </a>
            </div>
          </div>

          {/* Bloque derecho: Lockup [A_] + Recorte Editorial en Papel Cálido (#EAE2CE) */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="flex flex-col justify-between border border-hairline bg-[#0A0A0A]/85 p-6 backdrop-blur-sm">
              <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#A39F98]">
                <span>ID // BRAND_LOCKUP</span>
                <span className="text-vermilion">[VERIFIED]</span>
              </div>

              <BrandLogo variant="lockup" size="md" />

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
                <span>BOQUETE, PANAMÁ // UTC-5</span>
                <span>@AndrishExperience</span>
              </div>
            </div>

            {/* Tarjeta de contraste editorial en papel cálido #EAE2CE */}
            <div className="flex flex-1 flex-col justify-between bg-paper p-6 text-[#0A0A0A]">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#0A0A0A]/15 pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]">
                    ÍNDICE OPERATIVO
                  </span>
                  <span className="bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper">
                    2026
                  </span>
                </div>

                <ul className="space-y-3">
                  {DISCIPLINES.map((item) => (
                    <li
                      key={item.code}
                      className="flex items-start gap-3 border-b border-[#0A0A0A]/10 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#9E1C1C]">
                        {item.code}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold uppercase tracking-tight text-[#0A0A0A]">
                          {item.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#0A0A0A]/80">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 font-serif text-[1rem] italic text-[#0A0A0A]/80">
                “Entender el sistema desde adentro antes de confiar en él.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
