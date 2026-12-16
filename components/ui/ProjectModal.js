"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, ShieldAlert, Terminal, Film } from "lucide-react";
import { useSfx } from "@/components/providers/SfxProvider";

export default function ProjectModal({ project, onClose }) {
  const { playClick } = useSfx();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    previousFocusRef.current = document.activeElement;
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    function onKeyDown(e) {
      if (e.key === "Escape") {
        playClick();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose, playClick]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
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
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border ${
              project.theme === "paper"
                ? "border-[#0A0A0A] bg-paper text-[#0A0A0A]"
                : project.theme === "crimson"
                  ? "border-crimson/70 bg-[#0E0E0E] text-editorial"
                  : "border-hairline bg-[#0E0E0E] text-editorial"
            }`}
          >
            {/* Cabecera del Modal */}
            <div
              className={`sticky top-0 z-10 flex items-center justify-between border-b px-5 py-4 sm:px-7 ${
                project.theme === "paper"
                  ? "border-[#0A0A0A]/20 bg-paper"
                  : "border-hairline bg-[#0E0E0E]"
              }`}
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                {project.theme === "crimson" ? (
                  <ShieldAlert size={14} className="text-[#F45B5B]" aria-hidden="true" />
                ) : project.theme === "paper" ? (
                  <Film size={14} className="text-[#0A0A0A]" aria-hidden="true" />
                ) : (
                  <Terminal size={14} className="text-mustard" aria-hidden="true" />
                )}
                <span>{project.badge}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  playClick();
                  onClose();
                }}
                aria-label={`Cerrar modal de ${project.title}`}
                className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                  project.theme === "paper"
                    ? "border-[#0A0A0A]/30 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-paper"
                    : "border-hairline text-editorial hover:border-vermilion hover:text-vermilion"
                }`}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Contenido del Modal */}
            <div className="space-y-6 p-5 sm:p-7">
              <div>
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                    project.theme === "paper" ? "text-[#0A0A0A]/80" : "text-[#A39F98]"
                  }`}
                >
                  {project.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl"
                >
                  {project.title}{" "}
                  {project.italicTitle ? (
                    <span
                      className={`font-serif font-normal italic ${
                        project.theme === "paper" ? "text-crimson" : "text-mustard"
                      }`}
                    >
                      {project.italicTitle}
                    </span>
                  ) : null}
                </h3>
              </div>

              {/* Player bajo demanda si es un reel o VSL */}
              {project.embedUrl ? (
                <div className="border border-hairline bg-[#050505] p-2">
                  <div className="mb-2 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                    <span>[STREAM // ON-DEMAND PLAYER]</span>
                    <span className="text-vermilion">LIVE EMBED</span>
                  </div>
                  <div className="flex justify-center bg-[#0A0A0A]">
                    <iframe
                      src={project.embedUrl}
                      title={project.title}
                      className="h-[440px] w-full max-w-[360px] border-0 sm:h-[500px]"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : null}

              {/* Storyboard / Fases si es VSL Delita Wellness sin embed directo */}
              {project.storyboard ? (
                <div className="space-y-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]/80">
                    ARQUITECTURA DE RETENCIÓN Y CONVERSIÓN
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.storyboard.map((beat) => (
                      <div
                        key={beat.step}
                        className="border border-[#0A0A0A]/25 bg-[#F4EEE0] p-4"
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#9E1C1C]">
                          <span>{beat.step}</span>
                          <span>{beat.time}</span>
                        </div>
                        <p className="mt-1.5 font-display text-[1rem] font-bold text-[#0A0A0A]">
                          {beat.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#0A0A0A]/80">
                          {beat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <p
                className={`text-sm leading-relaxed sm:text-[1rem] ${
                  project.theme === "paper" ? "text-[#0A0A0A]/85" : "text-[#D6D2C9]"
                }`}
              >
                {project.description}
              </p>

              {/* Highlights técnicos */}
              {project.bullets?.length ? (
                <ul className="space-y-2 border-t border-current/15 pt-5">
                  {project.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 font-mono text-xs leading-relaxed"
                    >
                      <span
                        className={
                          project.theme === "paper"
                            ? "font-bold text-[#9E1C1C]"
                            : "font-bold text-vermilion"
                        }
                      >
                        [{String(i + 1).padStart(2, "0")}]
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* Footer CTAs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.tags?.map((tag) => (
                    <span
                      key={tag}
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                        project.theme === "paper"
                          ? "border-[#0A0A0A]/25 text-[#0A0A0A]"
                          : "border-hairline text-muted"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir recurso: ${project.title} (abre en nueva pestaña)`}
                      onClick={() => playClick()}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                        project.theme === "paper"
                          ? "border-[#0A0A0A]/60 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-paper"
                          : "border-hairline text-editorial hover:border-mustard hover:text-mustard"
                      }`}
                    >
                      Abrir recurso
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                  <a
                    href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Agendar proyecto similar en Google Calendar (abre en nueva pestaña)"
                    onClick={() => playClick()}
                    className="inline-flex items-center gap-2 bg-mustard px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
                  >
                    <Calendar size={14} aria-hidden="true" />
                    Agendar proyecto similar
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
