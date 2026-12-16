"use client";

import { Mail, ArrowUpRight, Calendar, AtSign } from "lucide-react";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { useSfx } from "@/components/providers/SfxProvider";

const LINKS = [
  {
    code: "01",
    label: "GitHub",
    sub: "github.com/kpt3o",
    href: "https://github.com/kpt3o",
    icon: ArrowUpRight,
    external: true,
    ariaLabel: "Perfil de GitHub de Andrish Landau (abre en nueva pestaña)",
  },
  {
    code: "02",
    label: "LinkedIn",
    sub: "Andrish Landau",
    href: "https://www.linkedin.com/in/andrish-landau-93070528b/",
    icon: ArrowUpRight,
    external: true,
    ariaLabel: "Perfil de LinkedIn de Andrish Landau (abre en nueva pestaña)",
  },
  {
    code: "03",
    label: "Correo directo",
    sub: "contacto@andrishexperience.com",
    href: "mailto:contacto@andrishexperience.com",
    icon: Mail,
    external: false,
    ariaLabel: "Enviar correo directo a contacto@andrishexperience.com",
  },
];

export default function Contact() {
  const { playClick, playTick } = useSfx();

  return (
    <SectionShell
      id="contacto"
      index="04"
      eyebrow="Contacto Directo"
      title="Hablemos de tu próximo"
      italicWord="sistema."
      tone="mustard"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            {LINKS.map((l) => (
              <MagneticButton
                key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                aria-label={l.ariaLabel}
                onClick={() => playClick()}
                onMouseEnter={() => playTick()}
                className="group flex flex-col justify-between border border-hairline bg-[#0A0A0A]/85 p-5 text-left text-[#F2EFE9] backdrop-blur-sm transition-colors hover:border-mustard"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#A39F98]">
                  <span>LINK // {l.code}</span>
                  <l.icon
                    size={15}
                    aria-hidden="true"
                    className="text-mustard transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <div className="mt-8">
                  <p className="font-display text-lg font-bold text-[#F2EFE9]">
                    {l.label}
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] text-[#A39F98]">
                    {l.sub}
                  </p>
                </div>
              </MagneticButton>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05} className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between border border-mustard/50 bg-[#0A0A0A]/85 p-6 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-mustard">
                <span>DISPONIBILIDAD // Q4 2026</span>
                <span className="flex items-center gap-1.5 text-[#F2EFE9]">
                  <AtSign size={12} className="text-vermilion" />
                  AndrishExperience
                </span>
              </div>
              <p className="mt-4 font-display text-xl font-bold text-[#F2EFE9]">
                ¿Tienes un proyecto de IA, auditoría OSINT o producción audiovisual?
              </p>
            </div>

            <a
              href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar reunión en Google Calendar (abre en nueva pestaña)"
              onClick={() => playClick()}
              className="mt-6 inline-flex items-center justify-between bg-mustard px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
            >
              <span>Agendar en Google Calendar</span>
              <Calendar size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
