import Link from "next/link";
import { ArrowLeft, MonitorPlay, ExternalLink, Play } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import PageShell from "@/components/layout/PageShell";

export const metadata = {
  title: "Setup Audiovisual y Ecosistema Técnico",
  description:
    "Herramientas de postproducción (Premiere Pro, After Effects, DaVinci Resolve), hardware y bóveda audiovisual de @AndrishExperience.",
  alternates: {
    canonical: "/setup",
  },
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://andrishexperience.com/setup",
    title: "Setup Audiovisual y Ecosistema Técnico | AndrishExperience",
    description:
      "Software, hardware y archivo audiovisual de edición short-form, podcasts, VSLs y VFX.",
  },
};

const PORTFOLIO_ITEMS = [
  {
    code: "01",
    title: "Edición Viral Short-Form",
    tech: "Premiere Pro + After Effects",
    size: "row-span-2",
    tone: "dark",
  },
  {
    code: "02",
    title: "Podcast Long-Form",
    tech: "DaVinci Resolve (Color Log)",
    size: "row-span-1",
    tone: "dark",
  },
  {
    code: "03",
    title: "Cobertura de Evento",
    tech: "Sony Vegas (Mis Inicios)",
    size: "row-span-1",
    tone: "paper",
  },
  {
    code: "04",
    title: "Reel Comercial / Producto",
    tech: "CapCut + Premiere",
    size: "col-span-1 md:col-span-2 row-span-1",
    tone: "dark",
  },
];

const TOOLS = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"];

const DRIVE_LINK =
  "https://drive.google.com/drive/folders/1S3yG7X2Hp5FcxQWheMbsboujDc9h-yme?usp=drive_link";

export default function SetupPage() {
  return (
    <PageShell mainClassName="pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-20 sm:px-8">
        {/* Cabecera angular */}
        <header className="space-y-8 border-b border-hairline pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-none border border-hairline bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-editorial transition-colors hover:border-vermilion hover:text-vermilion"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Volver al inicio
            </Link>

            <div className="flex items-center gap-3">
              <BrandLogo variant="monogram" size="sm" decorative />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A39F98]">
                @AndrishExperience
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-3 text-mustard">[ECOSISTEMA // HARDWARE &amp; MEDIA]</p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-editorial sm:text-6xl">
                Mi{" "}
                <span className="font-serif font-normal italic text-mustard">
                  ecosistema.
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-[#C7C2B8] sm:text-lg">
                Desglose del software, hardware y bóveda audiovisual donde opero entre
                ciberseguridad, automatización con IA y postproducción.
              </p>
            </div>

            <a
              href={DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver Bóveda audiovisual en Google Drive (abre en nueva pestaña)"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-none bg-mustard px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Ver Bóveda en Drive
            </a>
          </div>
        </header>

        {/* Galería Editorial Cyber-Analog */}
        <section aria-labelledby="heading-archivo-audiovisual" className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <MonitorPlay className="text-vermilion" size={20} aria-hidden="true" />
              <h2
                id="heading-archivo-audiovisual"
                className="font-display text-2xl font-bold text-editorial"
              >
                Archivo Audiovisual
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="border border-hairline bg-[#111111] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#A39F98]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_ITEMS.map((item) => {
              const isPaper = item.tone === "paper";
              return (
                <a
                  key={item.code}
                  href={DRIVE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${item.title} (${item.tech}) en Google Drive (abre en nueva pestaña)`}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-none border p-6 transition-colors ${
                    item.size
                  } ${
                    isPaper
                      ? "border-[#0A0A0A] bg-paper text-[#0A0A0A] hover:border-crimson"
                      : "border-hairline bg-[#111111] text-editorial hover:border-mustard"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className={isPaper ? "font-bold text-[#9E1C1C]" : "text-vermilion"}>
                      REEL // {item.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                        isPaper
                          ? "border-[#0A0A0A]/30 group-hover:bg-[#0A0A0A] group-hover:text-paper"
                          : "border-hairline group-hover:border-mustard group-hover:text-mustard"
                      }`}
                    >
                      <Play size={14} />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 font-mono text-xs uppercase tracking-wider ${
                        isPaper ? "text-[#0A0A0A]/80" : "text-[#A39F98]"
                      }`}
                    >
                      {item.tech}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
