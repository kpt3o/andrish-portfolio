import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import BrandLogo from "@/components/ui/BrandLogo";
import { getAllGuides } from "@/lib/guides";

export const metadata = {
  title: "Guías Técnicas de Ciberseguridad, Redes e IA",
  description:
    "Guías prácticas con comandos reales de Nmap, análisis de .pcap con TCPDump y Wireshark, y flujos gratuitos para creadores e IA por @AndrishExperience.",
  alternates: {
    canonical: "/guias",
  },
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://andrishexperience.com/guias",
    title: "Guías Técnicas de Ciberseguridad, Redes e IA | AndrishExperience",
    description:
      "Tutoriales aplicables de Nmap para TryHackMe/HTB, TCPDump/Wireshark y stacks sin suscripciones.",
  },
};

export default function GuiasIndexPage() {
  const guides = getAllGuides();

  return (
    <PageShell mainClassName="pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl space-y-12 px-4 pb-20 sm:px-8">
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
                FIELD NOTES // @ANDRISHEXPERIENCE
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="eyebrow flex items-center gap-3 text-[#E8AD15]">
                <span className="tabular font-semibold">[06]</span>
                <span className="h-[1px] w-8 bg-current opacity-60" aria-hidden="true" />
                <span>GUÍAS TÉCNICAS // DOCUMENTACIÓN</span>
              </p>

              <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
                Guías técnicas{" "}
                <span className="font-serif font-normal italic text-[#E8AD15]">
                  de campo.
                </span>
              </h1>

              <p className="text-[1rem] leading-relaxed text-[#D6D2C9] sm:text-lg">
                Flujos reproducibles, comandos probados y arquitectura sin relleno sobre
                ciberseguridad ofensiva/defensiva, análisis de tráfico y herramientas gratuitas de IA y creación.
              </p>
            </div>

            <Link
              href="/store"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-none bg-[#E8AD15] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
            >
              <span>Ver herramientas en /store</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <section aria-label="Listado de guías técnicas" className="grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-none border border-[#262626] bg-[#111111] p-6 transition-colors hover:border-[#E8AD15]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="font-semibold text-[#F04A1A]">{guide.code}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#A39F98]">
                    <Clock size={12} aria-hidden="true" />
                    {guide.readingTime}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8AD15]">
                  {guide.category}
                </p>

                <h2 className="font-display text-2xl font-bold leading-snug text-[#F2EFE9]">
                  {guide.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#D6D2C9]">
                  {guide.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#262626] pt-4">
                <Link
                  href={`/guias/${guide.slug}`}
                  aria-label={`Leer guía: ${guide.title}`}
                  className="inline-flex w-full items-center justify-between font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E8AD15] underline underline-offset-4 transition-colors hover:text-[#F04A1A]"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen size={14} aria-hidden="true" />
                    Leer guía completa
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
