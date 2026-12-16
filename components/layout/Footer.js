import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

const SITE_LINKS = [
  { href: "/store", label: "Store" },
  { href: "/lab/quitar-fondo", label: "Quitar Fondo (IA Local)" },
  { href: "/guias", label: "Guías" },
  { href: "/setup", label: "Setup" },
];

const LEGAL_LINKS = [
  { href: "/privacidad", label: "Política de Privacidad" },
  { href: "/terminos", label: "Términos y Condiciones" },
  { href: "/reembolsos", label: "Política de Reembolsos" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-hairline bg-[#0A0A0A]/95 text-[#F2EFE9]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8AD15]">
              ANDRISHEXPERIENCE [A_] // @AndrishExperience
            </p>
            <p className="text-sm text-[#D6D2C9]">
              Operado por <strong className="font-semibold text-[#F2EFE9]">Andrish Landau</strong> — Ciberseguridad, sistemas de IA y postproducción audiovisual.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#D6D2C9]">
            <a
              href="mailto:contacto@andrishexperience.com"
              className="inline-flex items-center gap-2 rounded-none text-[#F2EFE9] underline decoration-[#262626] underline-offset-4 transition-colors hover:text-[#E8AD15] hover:decoration-[#E8AD15]"
            >
              <Mail size={14} className="text-[#F04A1A]" aria-hidden="true" />
              <span>contacto@andrishexperience.com</span>
            </a>

            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[#E8AD15]" aria-hidden="true" />
              <span>Boquete, Chiriquí, Panamá</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A39F98]">
            <ShieldCheck size={14} className="text-[#E8AD15]" aria-hidden="true" />
            <span>© 2026 AndrishExperience · Ley 81 de Panamá</span>
          </div>

          <nav
            aria-label="Navegación de recursos y enlaces legales"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {SITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-none font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E8AD15] underline decoration-[#262626] underline-offset-4 transition-colors hover:text-[#F04A1A] hover:decoration-[#F04A1A]"
              >
                {item.label}
              </Link>
            ))}

            <span aria-hidden="true" className="hidden text-[#262626] sm:inline">
              |
            </span>

            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-none font-mono text-xs uppercase tracking-[0.14em] text-[#D6D2C9] underline decoration-[#262626] underline-offset-4 transition-colors hover:text-[#E8AD15] hover:decoration-[#E8AD15]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
