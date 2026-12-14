"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, ShieldAlert, Terminal, Film } from "lucide-react";
import { useSfx } from "@/components/providers/SfxProvider";

export default function ProjectModal({ project, onClose }) {
  const { playClick } = useSfx();

  useEffect(() => {
    if (!project) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") {
        playClick();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
          aria-label={project.title}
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
                  <ShieldAlert size={14} className="text-crimson" />
                ) : project.theme === "paper" ? (
                  <Film size={14} className="text-[#0A0A0A]" />
                ) : (
                  <Terminal size={14} className="text-mustard" />
                )}
                <span>{project.badge}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  onClose();
                }}
                aria-label="Cerrar modal"
                className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                  project.theme === "paper"
                    ? "border-[#0A0A0A]/30 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-paper"
                    : "border-hairline text-editorial hover:border-vermilion hover:text-vermilion"
                }`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Contenido del Modal */}
            <div className="space-y-6 p-5 sm:p-7">
              <div>
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                    project.theme === "paper" ? "text-[#0A0A0A]/70" : "text-muted"
                  }`}
                >
                  {project.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl">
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
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]/75">
                    ARQUITECTURA DE RETENCIÓN Y CONVERSIÓN
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.storyboard.map((beat) => (
                      <div
                        key={beat.step}
                        className="border border-[#0A0A0A]/25 bg-[#F4EEE0] p-4"
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-crimson">
                          <span>{beat.step}</span>
                          <span>{beat.time}</span>
                        </div>
                        <p className="mt-1.5 font-display text-base font-bold text-[#0A0A0A]">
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
                className={`text-sm leading-relaxed sm:text-base ${
                  project.theme === "paper" ? "text-[#0A0A0A]/85" : "text-[#C7C2B8]"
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
                            ? "font-bold text-crimson"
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
                      onClick={() => playClick()}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                        project.theme === "paper"
                          ? "bg-[#0A0A0A] text-paper hover:bg-crimson"
                          : "bg-mustard text-base hover:bg-mustard-bright"
                      }`}
                    >
                      Abrir recurso
                      <ExternalLink size={14} />
                    </a>
                  ) : null}
                  <a
                    href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick()}
                    className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                      project.theme === "paper"
                        ? "border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-paper"
                        : "border-hairline text-editorial hover:border-vermilion hover:text-vermilion"
                    }`}
                  >
                    <Calendar size={14} />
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
