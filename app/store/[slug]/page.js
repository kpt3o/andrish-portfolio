import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CreditCard,
  Download,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import CyberAnalogBg from "@/components/CyberAnalogBg";
import PageShell from "@/components/layout/PageShell";
import BrandLogo from "@/components/ui/BrandLogo";
import {
  CUANTO_PAYMENT_NOTE,
  getIndexableStoreProducts,
  getStoreProductBySlug,
} from "@/lib/storeProducts";
import { getGuideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return getIndexableStoreProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getStoreProductBySlug(slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  const canonicalPath = `/store/${product.slug}`;
  const ogImages = product.image
    ? [{ url: product.image, alt: product.imageAlt || product.title }]
    : undefined;

  return {
    title: product.seoTitle || product.title,
    description: product.seoDescription || product.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "es_PA",
      url: `https://andrishexperience.com${canonicalPath}`,
      title: `${product.seoTitle || product.title} | AndrishExperience`,
      description: product.seoDescription || product.summary,
      images: ogImages,
    },
  };
}

export default async function StoreProductPage({ params }) {
  const { slug } = await params;
  const product = getStoreProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedGuide = product.relatedGuideSlug
    ? getGuideBySlug(product.relatedGuideSlug)
    : null;

  const canonicalUrl = `https://andrishexperience.com/store/${product.slug}`;
  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${canonicalUrl}#product`,
        name: product.title,
        description: product.seoDescription || product.summary,
        sku: product.id,
        category: product.category,
        url: canonicalUrl,
        image: product.image
          ? `https://andrishexperience.com${product.image}`
          : undefined,
        brand: {
          "@type": "Brand",
          name: "AndrishExperience",
        },
        offers: {
          "@type": "Offer",
          url: product.checkoutUrl || canonicalUrl,
          priceCurrency: "USD",
          price: product.numericPrice ?? "0.00",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Person",
            name: "Andrish Landau",
          },
        },
      },
      ...(product.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${canonicalUrl}#faq`,
              mainEntity: product.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const isPaper = product.variant === "paper";

  return (
    <PageShell
      mainClassName="pt-28 sm:pt-32"
      background={<CyberAnalogBg variant="store" />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <article className="mx-auto max-w-6xl space-y-12 px-4 pb-20 sm:px-8">
        {/* Navegación superior */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-6">
          <Link
            href="/store"
            className="inline-flex items-center gap-2 rounded-none border border-[#262626] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A] hover:text-[#F04A1A]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Volver a la tienda
          </Link>

          <div className="flex items-center gap-3">
            <BrandLogo variant="monogram" size="sm" decorative />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A39F98]">
              {product.code} // {product.category}
            </span>
          </div>
        </div>

        {/* Cabecera de Producto + Portada + Acción */}
        <header className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-[#E8AD15]/50 bg-[#111111] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8AD15]">
                {product.badge}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]">
                {product.format}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.04] tracking-tight text-[#F2EFE9] sm:text-5xl">
              {product.title}
            </h1>

            <p className="text-[1rem] leading-relaxed text-[#D6D2C9] sm:text-lg">
              {product.summary}
            </p>

            {/* Bloque de precio y CTA */}
            <div
              className={`space-y-5 rounded-none border p-6 ${
                isPaper
                  ? "border-[#0A0A0A] bg-[#EAE2CE] text-[#0A0A0A]"
                  : "border-[#262626] bg-[#111111] text-[#F2EFE9]"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3 font-mono">
                  <span className="tabular text-3xl font-bold sm:text-4xl">
                    {product.price}
                  </span>
                  {product.compareAtPrice ? (
                    <span className="tabular text-sm line-through opacity-75">
                      {product.compareAtPrice}
                    </span>
                  ) : null}
                </div>

                <span
                  className={`font-mono text-xs uppercase tracking-[0.16em] ${
                    isPaper ? "text-[#9E1C1C] font-semibold" : "text-[#E8AD15]"
                  }`}
                >
                  {product.status === "FREE"
                    ? "DESCARGA DIRECTA"
                    : "Entrega digital tras confirmación"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {product.status === "FREE" && product.downloadUrl ? (
                  <a
                    href={product.downloadUrl}
                    download
                    aria-label={`Descargar PDF gratuito: ${product.title}`}
                    className="inline-flex items-center gap-2.5 rounded-none bg-[#E8AD15] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
                  >
                    <Download size={15} aria-hidden="true" />
                    {product.ctaLabel}
                  </a>
                ) : (
                  <a
                    href={product.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.ctaLabel}: ${product.title} — redirige a la pasarela de pago externa Cuanto.app (abre en nueva pestaña)`}
                    className="inline-flex items-center gap-2.5 rounded-none bg-[#E8AD15] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
                  >
                    <span>{product.ctaLabel} en Cuanto.app</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
              </div>

              {product.checkoutUrl ? (
                <div
                  className={`space-y-2 border-t pt-4 font-mono text-xs leading-relaxed ${
                    isPaper
                      ? "border-[#0A0A0A]/20 text-[#0A0A0A]/85"
                      : "border-[#262626] text-[#D6D2C9]"
                  }`}
                >
                  <p className="flex items-center gap-2">
                    <CreditCard
                      size={14}
                      aria-hidden="true"
                      className={isPaper ? "text-[#9E1C1C]" : "text-[#F04A1A]"}
                    />
                    <span>{CUANTO_PAYMENT_NOTE}</span>
                  </p>
                  <p>
                    Tarjetas se verifican al instante; Yappy, ACH y Clave pueden requerir verificación manual. Consulta{" "}
                    <Link
                      href="/terminos"
                      className={`underline underline-offset-4 ${
                        isPaper
                          ? "font-semibold text-[#9E1C1C] hover:text-[#0A0A0A]"
                          : "text-[#E8AD15] hover:text-[#F04A1A]"
                      }`}
                    >
                      Términos
                    </Link>{" "}
                    y{" "}
                    <Link
                      href="/reembolsos"
                      className={`underline underline-offset-4 ${
                        isPaper
                          ? "font-semibold text-[#9E1C1C] hover:text-[#0A0A0A]"
                          : "text-[#E8AD15] hover:text-[#F04A1A]"
                      }`}
                    >
                      Política de Reembolsos
                    </Link>
                    .
                  </p>
                </div>
              ) : (
                <p className="font-mono text-xs text-[#D6D2C9]">
                  Licencia de uso personal gratuita. Uso educativo y en entornos autorizados.
                </p>
              )}
            </div>
          </div>

          {/* Portada con next/image */}
          <div className="lg:col-span-5">
            {product.image ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-none border border-[#262626] bg-[#111111]">
                <Image
                  src={product.image}
                  alt={product.imageAlt || product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="rounded-none object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col justify-between rounded-none border border-[#F04A1A]/50 bg-[#111111] p-6">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#F04A1A]">{product.code}</span>
                  <span className="border border-[#262626] px-2 py-0.5 text-[#D6D2C9]">
                    {product.format}
                  </span>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F2EFE9]">
                    {product.title}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#A39F98]">
                    RECURSO TÉCNICO DESCARGABLE // @AndrishExperience
                  </p>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Lo que incluye + Temario detallado */}
        <section
          aria-labelledby="heading-temario"
          className="grid gap-8 border-t border-[#262626] pt-10 lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-5">
            <h2
              id="heading-temario"
              className="font-display text-2xl font-bold text-[#F2EFE9]"
            >
              Qué incluye este paquete
            </h2>
            <ul className="space-y-3 border border-[#262626] bg-[#111111] p-6">
              {product.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#D6D2C9]"
                >
                  <Check
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#E8AD15]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#F2EFE9]">
              Temario y estructura del contenido
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {product.syllabus?.map((block) => (
                <div
                  key={block.module}
                  className="border border-[#262626] bg-[#111111] p-5"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F04A1A]">
                    {block.module}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F2EFE9]">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6D2C9]">
                    {block.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        {product.faqs?.length ? (
          <section
            aria-labelledby="heading-faq"
            className="space-y-6 border-t border-[#262626] pt-10"
          >
            <div className="flex items-center gap-3">
              <HelpCircle size={20} className="text-[#E8AD15]" aria-hidden="true" />
              <h2
                id="heading-faq"
                className="font-display text-2xl font-bold text-[#F2EFE9]"
              >
                Preguntas frecuentes
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {product.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="border border-[#262626] bg-[#111111] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#F2EFE9]">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6D2C9]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Enlace a guía relacionada y soporte */}
        <section
          aria-label="Recursos relacionados"
          className="flex flex-col justify-between gap-6 border border-[#262626] bg-[#111111] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="space-y-2">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E8AD15]">
              <BookOpen size={14} aria-hidden="true" />
              <span>LECTURA RELACIONADA</span>
            </p>
            <p className="font-display text-xl font-bold text-[#F2EFE9]">
              {relatedGuide
                ? relatedGuide.title
                : "¿Dudas antes de comprar o necesitas soporte?"}
            </p>
            <p className="text-sm text-[#D6D2C9]">
              {relatedGuide
                ? relatedGuide.summary
                : "Escríbenos directamente a contacto@andrishexperience.com."}
            </p>
          </div>

          {relatedGuide ? (
            <Link
              href={`/guias/${relatedGuide.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-none border border-[#E8AD15] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E8AD15] transition-colors hover:bg-[#E8AD15] hover:text-[#0A0A0A]"
            >
              <span>Leer guía práctica</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ) : (
            <a
              href="mailto:contacto@andrishexperience.com"
              className="inline-flex shrink-0 items-center gap-2 rounded-none border border-[#E8AD15] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E8AD15] transition-colors hover:bg-[#E8AD15] hover:text-[#0A0A0A]"
            >
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Soporte directo</span>
            </a>
          )}
        </section>
      </article>
    </PageShell>
  );
}
