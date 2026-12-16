import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import { Dumbbell, Footprints, Wrench, Shield, Server } from "lucide-react";

const HABITS = [
  { icon: Dumbbell, label: "Entrenamiento de fuerza", code: "01" },
  { icon: Footprints, label: "Running de resistencia", code: "02" },
  { icon: Wrench, label: "Mecánica de bicicletas", code: "03" },
];

const ARSENAL = [
  "Wireshark",
  "Linux Systems",
  "PowerShell",
  "Python",
  "OSINT & SOCMINT",
  "Cloud Storage",
  "PC Building",
  "Next.js / FFmpeg",
];

export default function About() {
  return (
    <SectionShell
      id="sobre-mi"
      index="03"
      eyebrow="Manifiesto & Infraestructura"
      title="Disciplina que se nota"
      italicWord="fuera de la pantalla."
      variant="paper"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Columna izquierda: Perfil + Ciberseguridad & Hardware */}
        <div className="space-y-8 lg:col-span-7">
          <Reveal>
            <p className="text-lg leading-relaxed text-[#0A0A0A]/85 sm:text-xl">
              Estudiante de término en Ciberseguridad en la Universidad del Istmo,
              ingeniero junior y profesional independiente bajo{" "}
              <strong className="font-semibold text-[#0A0A0A]">@AndrishExperience</strong>.
              Construyo herramientas propias cuando las que existen no terminan de encajar, y
              prefiero desarmar un sistema desde el hardware hasta la nube antes de confiar en él.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-[#0A0A0A]/25 bg-[#F4EEE0] p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#9E1C1C]">
                  <Shield size={15} aria-hidden="true" />
                  Redes &amp; Seguridad
                </div>
                <p className="text-xs leading-relaxed text-[#0A0A0A]/85">
                  Análisis profundo de tráfico, auditoría de paquetes, automatización de
                  verificaciones y detección temprana de superficie expuesta.
                </p>
              </div>

              <div className="border border-[#0A0A0A]/25 bg-[#F4EEE0] p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#0A0A0A]">
                  <Server size={15} className="text-[#9E1C1C]" aria-hidden="true" />
                  Infraestructura &amp; Hardware
                </div>
                <p className="text-xs leading-relaxed text-[#0A0A0A]/85">
                  Ensamblaje de estaciones de trabajo a medida (PC Building) para edición y
                  cómputo, junto con despliegues escalables en la nube.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]/80">
                ARSENAL TÉCNICO
              </p>
              <div className="flex flex-wrap gap-2">
                {ARSENAL.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#0A0A0A]/30 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0A0A0A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Columna derecha: Recorte oscuro contrastado con Ética de trabajo */}
        <div className="lg:col-span-5">
          <Reveal delay={0.06}>
            <div className="border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-editorial sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mustard">
                  ÉTICA DE TRABAJO // OFFLINE
                </span>
                <span aria-hidden="true" className="h-2 w-2 bg-vermilion" />
              </div>

              <ul className="space-y-4">
                {HABITS.map((h) => (
                  <li
                    key={h.label}
                    className="flex items-center justify-between border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-[#141414] text-mustard">
                        <h.icon size={17} aria-hidden="true" />
                      </span>
                      <span className="font-display text-[1rem] font-medium text-editorial">
                        {h.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#A39F98]">/{h.code}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-hairline pt-4 font-serif text-lg italic text-paper/85">
                “Consistencia técnica primero; estética como consecuencia.”
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
