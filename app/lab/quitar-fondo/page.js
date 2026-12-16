import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Download,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CyberAnalogBg from "@/components/CyberAnalogBg";
import PageShell from "@/components/layout/PageShell";
import BrandLogo from "@/components/ui/BrandLogo";
import BgRemoverClient from "./BgRemoverClient";
import BeforeAfterSlider from "./BeforeAfterSlider";

const PAGE_TITLE =
  "Quitar Fondo de Imagen Gratis y 100% Privado | AndrishExperience";
const PAGE_DESCRIPTION =
  "Elimina el fondo de imágenes PNG, JPG o WebP gratis, sin marcas de agua y 100% en tu navegador con IA WebAssembly. Tus archivos nunca se suben a servidores.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/lab/quitar-fondo",
  },
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://andrishexperience.com/lab/quitar-fondo",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const WEB_APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Quitar Fondo de Imagen Gratis y 100% Privado",
  url: "https://andrishexperience.com/lab/quitar-fondo",
  description: PAGE_DESCRIPTION,
  applicationCategory: "DesignApplication",
  operatingSystem: "Any (Web Browser / WebAssembly)",
  browserRequirements: "Requires JavaScript and WebAssembly",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Andrish Landau",
    url: "https://andrishexperience.com",
  },
};

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Recorte automático en 1 clic",
    detail:
      "Segmentación neuronal inmediata sin selección manual ni trazados complejos.",
  },
  {
    icon: Download,
    title: "Descarga PNG sin marca de agua",
    detail:
      "Exportación directa en resolución original con canal alfa transparente listo para usar.",
  },
  {
    icon: ShieldCheck,
    title: "Privacidad total (IA 100% local en tu navegador)",
    detail:
      "El modelo ONNX corre en tu propio dispositivo; tus imágenes jamás tocan servidores externos.",
  },
];

const BEST_USE_CASES = [
  {
    code: "01 // RETRATOS",
    title: "Personas y cabello",
    detail:
      "Miniaturas de YouTube, fotos de perfil, avatares y retratos con iluminación frontal o lateral.",
  },
  {
    code: "02 // CATÁLOGO",
    title: "Productos para tiendas",
    detail:
      "Empaques, hardware, ropa y fichas de e-commerce listas para fondos limpios o composiciones.",
  },
  {
    code: "03 // ASSETS",
    title: "Objetos con bordes definidos",
    detail:
      "Dispositivos, ilustraciones, logotipos sobre papel y elementos de diseño gráfico.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "01. Sube tu imagen",
    detail:
      "Arrastra un archivo JPG, PNG o WebP (hasta 10 MB) o selecciónalo desde tu dispositivo.",
  },
  {
    step: "02",
    title: "02. La IA la procesa en tu navegador",
    detail:
      "El motor neuronal local separa al sujeto del fondo usando WebAssembly sin subir nada a la nube.",
  },
  {
    step: "03",
    title: "03. Descarga tu PNG transparente",
    detail:
      "Inspecciona el recorte sobre cuadrícula de transparencia y descarga el archivo limpio al instante.",
  },
];

export default function QuitarFondoPage() {
  return (
    <PageShell
      mainClassName="pt-28 sm:pt-32"
      background={<CyberAnalogBg variant="lab" />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }}
      />

      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-20 sm:px-8">
        {/* 1. Hero compacto + Workspace en 2 columnas */}
        <section aria-labelledby="heading-quitar-fondo" className="space-y-8">
          <header className="space-y-6 border-b border-[#262626] pb-8">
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
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D6D2C9]">
                  LAB // @ANDRISHEXPERIENCE
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="eyebrow text-[#F04A1A]">
                  [LAB // 01 · ZERO-UPLOAD AI]
                </p>
                <h1
                  id="heading-quitar-fondo"
                  className="font-display text-4xl font-bold tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl"
                >
                  Quitar{" "}
                  <span className="font-serif font-normal italic text-[#E8AD15]">
                    fondo
                  </span>{" "}
                  al instante.
                </h1>
              </div>

              <p className="max-w-md font-mono text-xs leading-relaxed text-[#D6D2C9]">
                Motor cliente WebAssembly · Sin registros · Sin marca de agua ·
                Cero transferencia a servidores.
              </p>
            </div>
          </header>

          <BgRemoverClient />
        </section>

        {/* 2. Bloque editorial 50/50 sobre papel cálido #EAE2CE */}
        <section
          aria-labelledby="heading-bloque-editorial"
          className="grid gap-8 border border-[#0A0A0A] bg-[#EAE2CE] p-6 text-[#0A0A0A] sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-12"
        >
          <div className="space-y-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#9E1C1C]">
              [PRODUCCIÓN VISUAL // CERO RENTAS]
            </p>
            <h2
              id="heading-bloque-editorial"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0A0A0A] sm:text-4xl"
            >
              Recortes transparentes listos para miniaturas, diseño y e-commerce
            </h2>
            <p className="text-base leading-relaxed text-[#0A0A0A]/85">
              Pensada para creadores, editores y tiendas que necesitan aislar
              sujetos con rapidez sin pagar membresías mensuales ni aceptar
              resoluciones recortadas con marcas de agua. Todo ocurre dentro de
              tu navegador con salida PNG nítida.
            </p>

            <div className="pt-2">
              <Link
                href="/store/zero-subscription-stack"
                className="inline-flex items-center gap-2 rounded-none bg-[#0A0A0A] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#EAE2CE] transition-colors hover:bg-[#F04A1A] hover:text-[#0A0A0A]"
              >
                <Layers size={14} aria-hidden="true" />
                <span>Explorar Zero-Subscription Stack</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <BeforeAfterSlider />
        </section>

        {/* 3. Beneficios, Precisión IA y Cómo funciona */}
        <section aria-labelledby="heading-beneficios" className="space-y-12">
          {/* Beneficios */}
          <div className="space-y-6">
            <div className="border-b border-[#262626] pb-4">
              <p className="eyebrow mb-2 text-[#E8AD15]">
                [ARQUITECTURA LOCAL // VENTAJAS]
              </p>
              <h2
                id="heading-beneficios"
                className="font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl"
              >
                Diseñada para velocidad y privacidad real
              </h2>
            </div>

            <ul className="grid gap-4 md:grid-cols-3">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <li
                    key={benefit.title}
                    className="flex flex-col justify-between gap-4 border border-[#262626] bg-[#111111] p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center border border-[#262626] bg-[#0A0A0A] text-[#E8AD15]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#F2EFE9]">
                        {benefit.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#D6D2C9]">
                        {benefit.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Qué recorta mejor */}
          <div className="border border-[#262626] bg-[#111111] p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#262626] pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F04A1A]">
                  [PRECISIÓN IA // CASOS ÓPTIMOS]
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F2EFE9]">
                  Qué recorta mejor
                </h2>
              </div>
              <p className="font-mono text-xs text-[#D6D2C9]">
                Consejo: usa el modo <strong className="text-[#E8AD15]">Alta precisión</strong> para bordes complejos.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {BEST_USE_CASES.map((item) => (
                <div
                  key={item.code}
                  className="space-y-2 border border-[#262626] bg-[#0A0A0A] p-5"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8AD15]">
                    {item.code}
                  </p>
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#F2EFE9]">
                    <Check
                      size={15}
                      className="shrink-0 text-[#F04A1A]"
                      aria-hidden="true"
                    />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D6D2C9]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cómo funciona: 3 pasos numerados */}
          <div className="space-y-6">
            <div className="border-b border-[#262626] pb-4">
              <p className="eyebrow mb-2 text-[#F04A1A]">
                [FLUJO // 3 PASOS]
              </p>
              <h2 className="font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                Cómo funciona
              </h2>
            </div>

            <ol className="grid gap-4 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col justify-between gap-4 border border-[#262626] bg-[#111111] p-6"
                >
                  <span className="tabular font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E8AD15]">
                    STEP // {item.step}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-[#F2EFE9]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#D6D2C9]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
