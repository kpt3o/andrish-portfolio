import Link from "next/link";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import BrandLogo from "@/components/ui/BrandLogo";

const OTHER_LEGAL_ROUTES = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/reembolsos", label: "Reembolsos" },
];

function renderLegalText(text) {
  if (!text) return null;
  const tokenRegex = /(contacto@andrishexperience\.com|\/store\b)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part === "contacto@andrishexperience.com") {
      return (
        <a
          key={idx}
          href="mailto:contacto@andrishexperience.com"
          className="text-[#E8AD15] underline underline-offset-4 transition-colors hover:text-[#F04A1A]"
        >
          contacto@andrishexperience.com
        </a>
      );
    }
    if (part === "/store") {
      return (
        <Link
          key={idx}
          href="/store"
          className="text-[#E8AD15] underline underline-offset-4 transition-colors hover:text-[#F04A1A]"
        >
          /store
        </Link>
      );
    }
    return part;
  });
}

export default function LegalDocument({
  code,
  eyebrow,
  title,
  italicWord,
  subtitle,
  updatedAt,
  currentPath,
  summaryBox,
  sections,
}) {
  return (
    <PageShell mainClassName="pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-8">
        <header className="space-y-8 border-b border-[#262626] pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-none border border-[#262626] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A] hover:text-[#F04A1A]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Volver al inicio
            </Link>

            <div className="flex items-center gap-3">
              <BrandLogo variant="monogram" size="sm" decorative />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A39F98]">
                LEGAL // {code}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <p className="eyebrow flex items-center gap-3 text-[#E8AD15]">
              <span className="tabular font-semibold">[{code}]</span>
              <span className="h-[1px] w-8 bg-current opacity-60" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>

            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-[#F2EFE9] sm:text-5xl">
              {title}{" "}
              {italicWord ? (
                <span className="font-serif font-normal italic text-[#E8AD15]">
                  {italicWord}
                </span>
              ) : null}
            </h1>

            <p className="max-w-3xl text-[1rem] leading-relaxed text-[#D6D2C9]">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A39F98]">
              <span>ÚLTIMA ACTUALIZACIÓN: {updatedAt}</span>
              <span>JURISDICCIÓN: REPÚBLICA DE PANAMÁ</span>
            </div>
          </div>
        </header>

        {summaryBox ? (
          <section
            aria-label="Resumen operativo y titularidad"
            className="mt-10 border border-[#0A0A0A] bg-[#EAE2CE] p-6 text-[#0A0A0A] sm:p-8"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/20 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#9E1C1C]">
                {summaryBox.badge}
              </span>
              <span className="bg-[#0A0A0A] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-[#EAE2CE]">
                @AndrishExperience
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#0A0A0A] sm:text-[1rem]">
              {summaryBox.text}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#0A0A0A]/15 pt-4 font-mono text-xs text-[#0A0A0A]">
              <a
                href="mailto:contacto@andrishexperience.com"
                className="inline-flex items-center gap-2 font-semibold underline decoration-[#9E1C1C] underline-offset-4 hover:text-[#9E1C1C]"
              >
                <Mail size={14} aria-hidden="true" />
                contacto@andrishexperience.com
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" />
                Boquete, Chiriquí, Panamá
              </span>
            </div>
          </section>
        ) : null}

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`heading-${section.id}`}
              className="border border-[#262626] bg-[#111111] p-6 text-[#D6D2C9] sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F04A1A]">
                  [{section.index}]
                </span>
                <h2
                  id={`heading-${section.id}`}
                  className="font-display text-xl font-bold tracking-tight text-[#F2EFE9] sm:text-2xl"
                >
                  {section.heading}
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-[#D6D2C9] sm:text-[1rem]">
                {section.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="text-[#D6D2C9]">
                    {renderLegalText(paragraph)}
                  </p>
                ))}

                {section.items?.length ? (
                  <ul className="space-y-2.5 border-t border-[#262626] pt-4 text-[#D6D2C9]">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[#D6D2C9]">
                        <span
                          aria-hidden="true"
                          className="mt-1 font-mono text-xs font-bold text-[#E8AD15]"
                        >
                          &gt;
                        </span>
                        <span className="text-[#D6D2C9]">
                          {item.label ? (
                            <strong className="font-semibold text-[#F2EFE9]">
                              {item.label}:{" "}
                            </strong>
                          ) : null}
                          {renderLegalText(item.text)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <nav
          aria-label="Documentos legales relacionados"
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-8"
        >
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]">
            DOCUMENTOS RELACIONADOS
          </span>
          <div className="flex flex-wrap gap-3">
            {OTHER_LEGAL_ROUTES.map((route) => {
              const isCurrent = route.href === currentPath;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`rounded-none border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                    isCurrent
                      ? "border-[#E8AD15] bg-[#E8AD15] font-semibold text-[#0A0A0A]"
                      : "border-[#262626] bg-[#111111] text-[#F2EFE9] hover:border-[#F04A1A] hover:text-[#F04A1A]"
                  }`}
                >
                  {route.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </PageShell>
  );
}
