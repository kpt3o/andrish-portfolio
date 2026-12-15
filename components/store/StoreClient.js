"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CreditCard,
  Download,
  ExternalLink,
  Layers,
  Lock,
  Shield,
  Terminal,
  X,
} from "lucide-react";
import { SfxProvider, useSfx } from "@/components/providers/SfxProvider";
import Nav from "@/components/layout/Nav";
import PaperGrain from "@/components/ui/PaperGrain";
import BrandLogo from "@/components/ui/BrandLogo";
import {
  CUANTO_PAYMENT_NOTE,
  STORE_FILTERS,
  STORE_PRODUCTS,
  filterStoreProducts,
} from "@/lib/storeProducts";

function ProductCover({ product }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!product.image) return null;

  const isPaper = product.variant === "paper";
  const isFlagship = product.variant === "flagship";

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-none border ${
        isPaper
          ? "border-[#0A0A0A]/25 bg-[#DDD4BD]"
          : isFlagship
            ? "border-[#D92B2B]/40 bg-[#111111]"
            : "border-[#262626] bg-[#111111]"
      }`}
    >
      {!imgFailed ? (
        <img
          src={product.image}
          alt={product.imageAlt || product.title}
          onError={() => setImgFailed(true)}
          className="h-full w-full rounded-none object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col justify-between p-5 ${
            isPaper
              ? "bg-[#DFD6C0] text-[#0A0A0A]"
              : "bg-[#111111] text-[#F2EFE9]"
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className={isPaper ? "text-[#0A0A0A]" : "text-[#F04A1A]"}>
              {product.code}
            </span>
            <span
              className={`border px-2 py-0.5 ${
                isPaper
                  ? "border-[#0A0A0A]/30 text-[#0A0A0A]"
                  : "border-[#262626] text-[#A39F98]"
              }`}
            >
              {product.category}
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
              {isFlagship ? (
                <Shield size={14} className="text-[#D92B2B]" />
              ) : (
                <Layers size={14} className="text-[#0A0A0A]" />
              )}
              <span className={isPaper ? "text-[#0A0A0A]/80" : "text-[#A39F98]"}>
                {product.format}
              </span>
            </div>
            <p className="font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
              {product.title}
            </p>
          </div>

          <div
            className={`flex items-center justify-between border-t pt-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
              isPaper
                ? "border-[#0A0A0A]/20 text-[#0A0A0A]/75"
                : "border-[#262626] text-[#A39F98]"
            }`}
          >
            <span>DOSSIER DIGITAL</span>
            <span>@ANDRISHEXPERIENCE</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductActionButton({ product, onConfirm }) {
  const isPaper = product.variant === "paper";
  const isFlagship = product.variant === "flagship";

  if (product.status === "IN_DEV") {
    return (
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-none border border-[#262626] bg-[#141414] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]"
      >
        <Lock size={14} />
        {product.ctaLabel}
      </span>
    );
  }

  if (product.status === "FREE" && product.downloadUrl) {
    return (
      <a
        href={product.downloadUrl}
        download
        onClick={() => onConfirm?.()}
        className="inline-flex items-center justify-center gap-2 rounded-none border border-[#262626] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A]"
      >
        <Download size={14} />
        {product.ctaLabel}
      </a>
    );
  }

  if (isFlagship) {
    return (
      <a
        href={product.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onConfirm?.()}
        className="inline-flex items-center justify-center gap-2 rounded-none bg-[#E8AD15] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
      >
        {product.ctaLabel}
        <ExternalLink size={14} />
      </a>
    );
  }

  if (isPaper) {
    return (
      <a
        href={product.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onConfirm?.()}
        className="inline-flex items-center justify-center gap-2 rounded-none bg-[#0A0A0A] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:bg-[#F04A1A]"
      >
        {product.ctaLabel}
        <ExternalLink size={14} />
      </a>
    );
  }

  return (
    <a
      href={product.checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onConfirm?.()}
      className="inline-flex items-center justify-center gap-2 rounded-none border border-[#262626] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A]"
    >
      {product.ctaLabel}
      <ExternalLink size={14} />
    </a>
  );
}

function StoreProductModal({ product, onClose }) {
  const { playClick, playConfirm } = useSfx();

  useEffect(() => {
    if (!product) return undefined;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        playClick();
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose, playClick]);

  const isPaper = product?.variant === "paper";
  const isFlagship = product?.variant === "flagship";

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key="store-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => {
            playClick();
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/85 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-none border ${
              isPaper
                ? "border-[#0A0A0A] bg-[#EAE2CE] text-[#0A0A0A]"
                : isFlagship
                  ? "border-[#D92B2B] bg-[#0E0E0E] text-[#F2EFE9]"
                  : "border-[#262626] bg-[#0E0E0E] text-[#F2EFE9]"
            }`}
          >
            {/* Cabecera del Modal */}
            <div
              className={`sticky top-0 z-10 flex items-center justify-between border-b px-5 py-4 sm:px-7 ${
                isPaper
                  ? "border-[#0A0A0A]/20 bg-[#EAE2CE]"
                  : "border-[#262626] bg-[#0E0E0E]"
              }`}
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <Terminal
                  size={14}
                  className={
                    isPaper
                      ? "text-[#0A0A0A]"
                      : isFlagship
                        ? "text-[#D92B2B]"
                        : "text-[#E8AD15]"
                  }
                />
                <span>{product.badge}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  onClose();
                }}
                aria-label="Cerrar detalles"
                className={`flex h-8 w-8 items-center justify-center rounded-none border transition-colors ${
                  isPaper
                    ? "border-[#0A0A0A]/30 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#EAE2CE]"
                    : "border-[#262626] text-[#F2EFE9] hover:border-[#F04A1A] hover:text-[#F04A1A]"
                }`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Cuerpo */}
            <div className="space-y-6 p-5 sm:p-7">
              <div className="space-y-2">
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                    isPaper ? "text-[#0A0A0A]/70" : "text-[#A39F98]"
                  }`}
                >
                  {product.category} // {product.format}
                </p>
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                  {product.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed sm:text-base ${
                    isPaper ? "text-[#0A0A0A]/85" : "text-[#A39F98]"
                  }`}
                >
                  {product.summary}
                </p>
              </div>

              <div
                className={`space-y-3 border-t border-b py-5 ${
                  isPaper ? "border-[#0A0A0A]/20" : "border-[#262626]"
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em]">
                  Qué incluye este paquete
                </p>
                <ul className="space-y-2.5">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${
                          isPaper
                            ? "text-[#D92B2B]"
                            : isFlagship
                              ? "text-[#E8AD15]"
                              : "text-[#F04A1A]"
                        }`}
                      />
                      <span className={isPaper ? "text-[#0A0A0A]" : "text-[#F2EFE9]"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-3 font-mono">
                  <span className="tabular text-2xl font-bold">{product.price}</span>
                  {product.compareAtPrice ? (
                    <span className="tabular text-sm line-through opacity-60">
                      {product.compareAtPrice}
                    </span>
                  ) : null}
                </div>

                <ProductActionButton product={product} onConfirm={playConfirm} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function StoreContent() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { playClick, playTick, playConfirm } = useSfx();

  const visibleProducts = filterStoreProducts(activeFilter);

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F2EFE9]">
      <PaperGrain />
      <Nav />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-8">
        {/* Cabecera Editorial Compacta */}
        <header className="space-y-8 border-b border-[#262626] pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              onClick={() => playClick()}
              className="inline-flex items-center gap-2 rounded-none border border-[#262626] bg-[#111111] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A]"
            >
              <ArrowLeft size={14} />
              Volver al portafolio
            </Link>

            <div className="flex items-center gap-3">
              <BrandLogo variant="monogram" size="sm" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A39F98]">
                STORE // @ANDRISHEXPERIENCE
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="eyebrow flex items-center gap-3 text-[#E8AD15]">
                <span className="tabular font-semibold">[05]</span>
                <span className="h-[1px] w-8 bg-current opacity-60" />
                <span>CATÁLOGO DIGITAL // CYBER &amp; IA</span>
              </p>

              <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
                Herramientas de campo,{" "}
                <span className="font-serif font-normal italic text-[#E8AD15]">
                  sin suscripciones.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#A39F98] sm:text-lg">
                Playbooks técnicos de ciberseguridad, bóvedas Markdown y stacks
                offline listos para producción real. Descarga directa, sin rentas
                mensuales.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 rounded-none border border-[#262626] bg-[#111111] px-4 py-3 font-mono text-xs text-[#F2EFE9]">
              <CreditCard size={15} className="shrink-0 text-[#F04A1A]" />
              <span>{CUANTO_PAYMENT_NOTE}</span>
            </div>
          </div>
        </header>

        {/* Barra de Filtros Animados con layoutId */}
        <section aria-label="Filtros del catálogo" className="py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filtrar productos por categoría"
              className="inline-flex flex-wrap border border-[#262626] bg-[#111111]"
            >
              {STORE_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      playClick();
                      setActiveFilter(filter.id);
                    }}
                    onMouseEnter={() => playTick()}
                    className={`relative px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      isSelected
                        ? "text-[#F2EFE9]"
                        : "text-[#A39F98] hover:text-[#F2EFE9]"
                    }`}
                  >
                    <span className="relative z-10">{filter.label}</span>
                    {isSelected ? (
                      <motion.span
                        layoutId="store-filter-indicator"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F04A1A]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]">
              Mostrando {visibleProducts.length} / {STORE_PRODUCTS.length} ítems
            </span>
          </div>
        </section>

        {/* Grid Asimétrico */}
        <section aria-label="Productos digitales">
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product) => {
                const isPaper = product.variant === "paper";
                const isFlagship = product.variant === "flagship";
                const isRoadmap = product.status === "IN_DEV";
                const span =
                  activeFilter === "ALL" ? product.spanClass : "lg:col-span-1";

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className={`group relative flex flex-col justify-between rounded-none border p-6 transition-colors sm:p-7 ${span} ${
                      isPaper
                        ? "border-[#0A0A0A] bg-[#EAE2CE] text-[#0A0A0A]"
                        : isFlagship
                          ? "border-[#D92B2B] bg-[#111111] text-[#F2EFE9]"
                          : "border-[#262626] bg-[#111111] text-[#F2EFE9] hover:border-[#F04A1A]/60"
                    }`}
                  >
                    <div className="space-y-5">
                      {/* Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span
                          className={`inline-flex items-center gap-2 font-semibold ${
                            isFlagship
                              ? "text-[#D92B2B]"
                              : isPaper
                                ? "text-[#0A0A0A]"
                                : isRoadmap
                                  ? "text-[#A39F98]"
                                  : "text-[#F04A1A]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 ${
                              isFlagship
                                ? "bg-[#D92B2B]"
                                : isPaper
                                  ? "bg-[#0A0A0A]"
                                  : isRoadmap
                                    ? "bg-[#A39F98]"
                                    : "bg-[#F04A1A]"
                            }`}
                          />
                          {product.badge}
                        </span>

                        <span
                          className={`border px-2 py-0.5 ${
                            isPaper
                              ? "border-[#0A0A0A]/30 text-[#0A0A0A]"
                              : "border-[#262626] text-[#A39F98]"
                          }`}
                        >
                          {product.category}
                        </span>
                      </div>

                      {/* Portada visual (con fallback editorial limpio) */}
                      <ProductCover product={product} />

                      {/* Título, formato y resumen */}
                      <div className="space-y-2.5">
                        <p
                          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                            isPaper ? "text-[#0A0A0A]/75" : "text-[#A39F98]"
                          }`}
                        >
                          {product.format}
                        </p>

                        <h2 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                          {product.title}
                        </h2>

                        <p
                          className={`text-sm leading-relaxed sm:text-base ${
                            isPaper ? "text-[#0A0A0A]/85" : "text-[#A39F98]"
                          }`}
                        >
                          {product.summary}
                        </p>
                      </div>
                    </div>

                    {/* Precio + Acciones */}
                    <div
                      className={`mt-7 space-y-5 border-t pt-5 ${
                        isPaper ? "border-[#0A0A0A]/20" : "border-[#262626]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3 font-mono">
                          <span className="tabular text-2xl font-bold sm:text-3xl">
                            {product.price}
                          </span>
                          {product.compareAtPrice ? (
                            <span className="tabular text-sm line-through opacity-60">
                              {product.compareAtPrice}
                            </span>
                          ) : null}
                        </div>

                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            isPaper ? "text-[#0A0A0A]/70" : "text-[#A39F98]"
                          }`}
                        >
                          {product.status === "AVAILABLE"
                            ? "ENTREGA INMEDIATA"
                            : product.status === "FREE"
                              ? "DESCARGA DIRECTA"
                              : "PRÓXIMAMENTE"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <ProductActionButton
                          product={product}
                          onConfirm={playConfirm}
                        />

                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setSelectedProduct(product);
                          }}
                          onMouseEnter={() => playTick()}
                          className={`inline-flex items-center gap-1.5 rounded-none border px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                            isPaper
                              ? "border-[#0A0A0A]/30 text-[#0A0A0A] hover:border-[#F04A1A] hover:text-[#F04A1A]"
                              : "border-[#262626] text-[#F2EFE9] hover:border-[#F04A1A]"
                          }`}
                        >
                          Ver qué incluye
                          <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Footer coherente con @AndrishExperience */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-10 font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]">
          <span>© 2026 ANDRISH EXPERIENCE [A_] // @AndrishExperience</span>
          <Link
            href="/"
            onClick={() => playClick()}
            className="inline-flex items-center gap-2 text-[#F2EFE9] transition-colors hover:text-[#F04A1A]"
          >
            <ArrowLeft size={13} />
            Volver al portafolio principal
          </Link>
        </footer>
      </main>

      <StoreProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function StoreClient() {
  return (
    <SfxProvider>
      <StoreContent />
    </SfxProvider>
  );
}
