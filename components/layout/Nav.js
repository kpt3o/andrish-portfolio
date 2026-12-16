"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { scrollState, lenisRef } from "@/lib/scrollState";
import { toneOf } from "@/lib/tone";
import BrandLogo from "@/components/ui/BrandLogo";
import { useSfx } from "@/components/providers/SfxProvider";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isStore = pathname?.startsWith("/store");
  const isGuides = pathname?.startsWith("/guias");

  const [active, setActive] = useState(SECTIONS[0].id);
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);
  const { enabled: sfxEnabled, toggle: toggleSfx, playClick, playTick } = useSfx();

  // Progreso continuo leído por rAF sin provocar re-renders en React.
  useEffect(() => {
    let raf;
    function loop() {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${scrollState.progress})`;
      }
      raf = requestAnimationFrame(loop);
    }
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") {
        playClick();
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, playClick]);

  function goTo(id) {
    playClick();
    setOpen(false);
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const tone = toneOf(
    isStore || isGuides
      ? "vermilion"
      : (SECTIONS.find((s) => s.id === active)?.accent ?? "mustard")
  );

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#E8AD15] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-[#0A0A0A]"
      >
        Saltar al contenido principal
      </a>

      {/* Barra superior angular de progreso */}
      <div className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[#171717]">
        <div
          ref={barRef}
          className={`h-full origin-left transition-colors duration-300 ${tone.bg}`}
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header className="fixed inset-x-0 top-[2px] z-40 border-b border-hairline/80 bg-[#0A0A0A]/75 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          {/* Izquierda: Monograma [A_] */}
          <div className="flex items-center gap-4">
            {isHome ? (
              <button
                type="button"
                onClick={() => goTo("inicio")}
                aria-label="Ir al inicio — AndrishExperience"
                className="group flex items-center gap-3 focus-visible:outline-vermilion"
              >
                <BrandLogo variant="monogram" size="sm" decorative />
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#A39F98] transition-colors group-hover:text-editorial lg:inline-block">
                  @AndrishExperience
                </span>
              </button>
            ) : (
              <Link
                href="/"
                onClick={() => playClick()}
                aria-label="Ir al inicio — AndrishExperience"
                className="group flex items-center gap-3 focus-visible:outline-vermilion"
              >
                <BrandLogo variant="monogram" size="sm" decorative />
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#A39F98] transition-colors group-hover:text-editorial lg:inline-block">
                  @AndrishExperience
                </span>
              </Link>
            )}
          </div>

          {/* Centro: Navegación angular */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center border border-hairline bg-[#111111] md:flex"
          >
            {SECTIONS.map((s) => {
              const isActive = isHome && active === s.id;
              const itemClass = `relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                isActive ? "text-editorial" : "text-muted hover:text-editorial"
              }`;
              const inner = (
                <>
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="text-[10px] text-[#A39F98]">{s.index}</span>
                    {s.nav}
                  </span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-vermilion"
                    />
                  ) : null}
                </>
              );

              if (isHome) {
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(s.id)}
                    onMouseEnter={() => playTick()}
                    className={itemClass}
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <Link
                  key={s.id}
                  href={s.id === "inicio" ? "/" : `/#${s.id}`}
                  onClick={() => {
                    playClick();
                    setOpen(false);
                  }}
                  onMouseEnter={() => playTick()}
                  className={itemClass}
                >
                  {inner}
                </Link>
              );
            })}

            <Link
              href="/store"
              onClick={() => {
                playClick();
                setOpen(false);
              }}
              onMouseEnter={() => playTick()}
              className={`relative border-l border-hairline px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                isStore ? "text-editorial" : "text-mustard hover:text-editorial"
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="text-[10px] text-[#A39F98]">05</span>
                STORE
              </span>
              {isStore ? (
                <motion.span
                  layoutId="nav-active-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-vermilion"
                />
              ) : null}
            </Link>

            <Link
              href="/guias"
              onClick={() => {
                playClick();
                setOpen(false);
              }}
              onMouseEnter={() => playTick()}
              className={`relative hidden border-l border-hairline px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors lg:inline-flex ${
                isGuides ? "text-editorial" : "text-[#D6D2C9] hover:text-editorial"
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="text-[10px] text-[#A39F98]">06</span>
                GUÍAS
              </span>
              {isGuides ? (
                <motion.span
                  layoutId="nav-active-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-vermilion"
                />
              ) : null}
            </Link>
          </nav>

          {/* Derecha: Toggle SFX + Menú móvil */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSfx}
              aria-pressed={sfxEnabled}
              aria-label={
                sfxEnabled
                  ? "Desactivar sonido táctil de interfaz"
                  : "Activar sonido táctil de interfaz"
              }
              title="Activar o desactivar sonido táctil"
              className={`flex items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                sfxEnabled
                  ? "border-vermilion bg-[#141414] text-editorial"
                  : "border-hairline bg-[#111111] text-[#A39F98] hover:border-muted hover:text-editorial"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 ${
                  sfxEnabled ? "bg-vermilion" : "bg-muted"
                }`}
              />
              {sfxEnabled ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
              <span>SFX: {sfxEnabled ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                setOpen((v) => !v);
              }}
              aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-controls="mobile-nav-drawer"
              className="border border-hairline bg-[#111111] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-editorial md:hidden"
              aria-expanded={open}
            >
              {open ? "CERRAR" : "MENÚ"}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil angular */}
      {open ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navegación móvil"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0A0A0A] px-6 pt-24 pb-10 md:hidden"
        >
          <div className="flex flex-col border-t border-hairline">
            {SECTIONS.map((s) =>
              isHome ? (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(s.id)}
                  className="flex items-baseline justify-between border-b border-hairline py-5 text-left"
                >
                  <span className="font-display text-2xl font-bold uppercase tracking-tight text-editorial">
                    {s.nav}
                  </span>
                  <span className="font-mono text-xs tracking-widest text-vermilion">
                    /{s.index}
                  </span>
                </button>
              ) : (
                <Link
                  key={s.id}
                  href={s.id === "inicio" ? "/" : `/#${s.id}`}
                  onClick={() => {
                    playClick();
                    setOpen(false);
                  }}
                  className="flex items-baseline justify-between border-b border-hairline py-5 text-left"
                >
                  <span className="font-display text-2xl font-bold uppercase tracking-tight text-editorial">
                    {s.nav}
                  </span>
                  <span className="font-mono text-xs tracking-widest text-vermilion">
                    /{s.index}
                  </span>
                </Link>
              )
            )}

            <Link
              href="/store"
              onClick={() => {
                playClick();
                setOpen(false);
              }}
              className="flex items-baseline justify-between border-b border-hairline py-5 text-left"
            >
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-mustard">
                STORE
              </span>
              <span className="font-mono text-xs tracking-widest text-vermilion">
                /05
              </span>
            </Link>

            <Link
              href="/guias"
              onClick={() => {
                playClick();
                setOpen(false);
              }}
              className="flex items-baseline justify-between border-b border-hairline py-5 text-left"
            >
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-editorial">
                GUÍAS
              </span>
              <span className="font-mono text-xs tracking-widest text-vermilion">
                /06
              </span>
            </Link>
          </div>

          <div className="flex items-center justify-between border border-hairline bg-paper p-4 text-[#0A0A0A]">
            <span className="font-mono text-xs uppercase tracking-widest">
              @AndrishExperience
            </span>
            <span className="font-serif text-lg italic">experience.</span>
          </div>
        </nav>
      ) : null}
    </>
  );
}
