import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, ListOrdered, Terminal } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import BrandLogo from "@/components/ui/BrandLogo";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return { title: "Guía no encontrada" };
  }

  const canonicalPath = `/guias/${guide.slug}`;
  return {
    title: guide.seoTitle || guide.title,
    description: guide.seoDescription || guide.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      locale: "es_PA",
      url: `https://andrishexperience.com${canonicalPath}`,
      title: `${guide.seoTitle || guide.title} | AndrishExperience`,
      description: guide.seoDescription || guide.summary,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: ["Andrish Landau"],
    },
  };
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const canonicalUrl = `https://andrishexperience.com/guias/${guide.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription || guide.summary,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "es",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Person",
      name: "Andrish Landau",
      alternateName: "@AndrishExperience",
      url: "https://andrishexperience.com",
    },
    publisher: {
      "@type": "Person",
      name: "AndrishExperience",
      url: "https://andrishexperience.com",
    },
  };

  return (
    <PageShell mainClassName="pt-28 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="mx-auto max-w-4xl space-y-10 px-4 pb-20 sm:px-8">
        {/* Barra superior */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-6">
          <Link
            href="/guias"
            className="inline-flex items-center gap-2 rounded-none border border-[#262626] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A] hover:text-[#F04A1A]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Volver a guías
          </Link>

          <div className="flex items-center gap-3">
            <BrandLogo variant="monogram" size="sm" decorative />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A39F98]">
              {guide.code}
            </span>
          </div>
        </div>

        {/* Cabecera del artículo */}
        <header className="space-y-5 border-b border-[#262626] pb-8">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="text-[#E8AD15]">{guide.category}</span>
            <span className="inline-flex items-center gap-1.5 text-[#A39F98]">
              <Clock size={13} aria-hidden="true" />
              {guide.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-[#F2EFE9] sm:text-5xl">
            {guide.title}
          </h1>

          <p className="text-[1rem] leading-relaxed text-[#D6D2C9] sm:text-lg">
            {guide.summary}
          </p>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A39F98]">
            POR ANDRISH LANDAU (@AndrishExperience) · ACTUALIZADO: {guide.updatedAt}
          </p>
        </header>

        {/* Índice limpio */}
        <nav
          aria-label="Índice de la guía"
          className="border border-[#0A0A0A] bg-[#EAE2CE] p-6 text-[#0A0A0A]"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#9E1C1C]">
            <ListOrdered size={15} aria-hidden="true" />
            <span>ÍNDICE DE CONTENIDO</span>
          </div>
          <ol className="space-y-2 text-sm font-medium">
            {guide.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-[#0A0A0A] underline decoration-[#9E1C1C]/50 underline-offset-4 transition-colors hover:text-[#9E1C1C]"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Secciones del artículo */}
        <div className="space-y-8">
          {guide.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`heading-${section.id}`}
              className="scroll-mt-28 space-y-4 border border-[#262626] bg-[#111111] p-6 text-[#D6D2C9] sm:p-8"
            >
              <h2
                id={`heading-${section.id}`}
                className="font-display text-xl font-bold text-[#F2EFE9] sm:text-2xl"
              >
                {section.heading}
              </h2>

              <div className="space-y-4 text-sm leading-relaxed text-[#D6D2C9] sm:text-[1rem]">
                {section.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="text-[#D6D2C9]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.codeBlock ? (
                <div className="border border-[#262626] bg-[#060606]">
                  <div className="flex items-center gap-2 border-b border-[#1E1E1E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8AD15]">
                    <Terminal size={13} aria-hidden="true" />
                    <span>{section.codeBlock.label}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F2EFE9]">
                    <code>{section.codeBlock.code}</code>
                  </pre>
                </div>
              ) : null}

              {section.bullets?.length ? (
                <ul className="space-y-2 border-t border-[#262626] pt-4 text-sm text-[#D6D2C9]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[#D6D2C9]">
                      <span aria-hidden="true" className="font-mono font-bold text-[#E8AD15]">
                        &gt;
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {/* Bloque CTA hacia /store */}
        {guide.ctas?.length ? (
          <section
            aria-label="Recursos y herramientas recomendadas"
            className="space-y-4 border-t border-[#262626] pt-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E8AD15]">
              SIGUIENTE PASO // RECURSOS EN /STORE
            </p>

            <div className={`grid gap-4 ${guide.ctas.length > 1 ? "md:grid-cols-2" : ""}`}>
              {guide.ctas.map((cta) => (
                <div
                  key={cta.href}
                  className="flex flex-col justify-between gap-5 border border-[#262626] bg-[#111111] p-6"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F04A1A]">
                      {cta.badge}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#F2EFE9]">
                      {cta.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#D6D2C9]">
                      {cta.description}
                    </p>
                  </div>

                  <Link
                    href={cta.href}
                    className={`inline-flex items-center justify-between gap-2 rounded-none px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      cta.primary
                        ? "bg-[#E8AD15] text-[#0A0A0A] hover:bg-[#F2B705]"
                        : "border border-[#262626] bg-[#0A0A0A] text-[#F2EFE9] hover:border-[#E8AD15] hover:text-[#E8AD15]"
                    }`}
                  >
                    <span>{cta.label}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </PageShell>
  );
}
