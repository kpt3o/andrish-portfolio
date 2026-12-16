"use client";

import { useState } from "react";
import Link from "next/link";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { useSfx } from "@/components/providers/SfxProvider";
import { Terminal, Send, Loader2, Calendar, ArrowUpRight } from "lucide-react";

const QUICK_PROMPTS = [
  {
    code: "01",
    label: "Desarrollo Web",
    query: "¿Qué incluye tu servicio de desarrollo web y arquitectura Next.js?",
  },
  {
    code: "02",
    label: "Agentes IA",
    query: "¿Cómo implementas automatizaciones con IA y agentes de video para empresas?",
  },
  {
    code: "03",
    label: "Postproducción & VSL",
    query: "¿Cómo trabajas la edición de Reels y VSLs enfocados en retención?",
  },
];

export default function AiTools() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [flashOutput, setFlashOutput] = useState(false);
  const { playClick, playTick, playConfirm } = useSfx();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) {
      setHasError(true);
      return;
    }

    playClick();
    setIsLoading(true);
    setHasError(false);
    setResponse("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim().slice(0, 600) }),
      });

      const data = await res.json();

      if (data.error) {
        setHasError(true);
        setResponse(`[Error del sistema]: ${data.error}`);
      } else {
        setResponse(data.result);
        playConfirm();
        setFlashOutput(true);
        setTimeout(() => setFlashOutput(false), 260);
      }
    } catch {
      setHasError(true);
      setResponse("[Error crítico]: Conexión rechazada por el servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  // Mantiene soporte para enlaces Markdown devueltos por la IA con estética angular
  const renderResponse = (text) => {
    if (!text) return null;
    const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      parts.push(
        <span key={match.index} className="inline-block my-1.5 mr-2">
          <a
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick()}
            className="inline-flex items-center gap-2 border border-mustard bg-mustard/10 px-3 py-1 font-mono text-xs font-medium text-mustard transition-colors hover:bg-mustard hover:text-[#0A0A0A]"
          >
            <Calendar size={13} />
            {match[1]}
            <ArrowUpRight size={12} />
          </a>
        </span>
      );
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }
    return parts;
  };

  return (
    <SectionShell
      id="herramientas-ia"
      index="02"
      eyebrow="Asistente IA // Groq Inference"
      title="Terminal de consulta"
      italicWord="directa."
      tone="vermilion"
    >
      <Reveal>
        <div className="relative border border-[#262626] bg-[#0A0A0A]/85 backdrop-blur-sm">
          {/* Micro-flash técnico en #88E5F2 cuando llega la respuesta */}
          {flashOutput ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 border border-flash/80 bg-flash/5 animate-cyan-flash"
            />
          ) : null}

          {/* Barra superior estilo terminal cyber-analog */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#111111]/85 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2EFE9]">
              <span aria-hidden="true" className="h-2 w-2 bg-vermilion animate-vermilion-cursor" />
              <Terminal size={14} className="text-mustard" aria-hidden="true" />
              <span>ANDRISH_AI.SH // GROQ</span>
            </div>

            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
              <span className="hidden sm:inline">@AndrishExperience</span>
              <span className="border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 text-mustard">
                READY
              </span>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-8">
            {/* Sugerencias rápidas angulares */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A39F98]">
                CONSULTAS RÁPIDAS (CLIC PARA CARGAR PROMPT)
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    disabled={isLoading}
                    onMouseEnter={() => playTick()}
                    onClick={() => {
                      playClick();
                      setPrompt(item.query);
                    }}
                    className="inline-flex items-center gap-2 border border-[#262626] bg-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2EFE9] transition-colors hover:border-mustard hover:text-mustard disabled:opacity-50"
                  >
                    <span className="text-vermilion">[{item.code}]</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Formulario de Terminal */}
            <form onSubmit={handleGenerate} className="space-y-3">
              <label
                htmlFor="prompt"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A39F98]"
              >
                <span className="font-bold text-vermilion">$&gt;</span>
                <span>Consulta sobre servicios, stack o disponibilidad:</span>
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex flex-1 items-center border border-[#262626] bg-[#060606] focus-within:border-vermilion">
                  <span
                    aria-hidden="true"
                    className="pl-4 font-mono text-sm font-bold text-vermilion select-none"
                  >
                    &gt;_
                  </span>
                  <input
                    id="prompt"
                    type="text"
                    maxLength={600}
                    value={prompt}
                    onChange={(e) => {
                      setPrompt(e.target.value);
                      if (hasError) setHasError(false);
                    }}
                    aria-invalid={hasError ? "true" : undefined}
                    aria-describedby="prompt-privacy-note"
                    placeholder="Ej. ¿Cómo automatizas sistemas con IA o editas VSLs?"
                    className="w-full rounded-none bg-transparent px-3 py-4 font-mono text-sm text-[#F2EFE9] placeholder:text-[#8C8984] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#F04A1A]"
                    disabled={isLoading}
                  />
                  {!prompt && !isLoading ? (
                    <span
                      aria-hidden="true"
                      className="mr-4 h-4 w-2 shrink-0 bg-vermilion animate-vermilion-cursor"
                    />
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-none border border-[#262626] bg-[#141414] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-vermilion hover:text-vermilion disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      PROCESANDO
                    </>
                  ) : (
                    <>
                      EJECUTAR <Send size={14} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              <p
                id="prompt-privacy-note"
                className="font-mono text-[11px] leading-relaxed text-[#A39F98]"
              >
                Aviso: Tu consulta se procesa en tiempo real vía Groq y no se guarda en bases de datos propias. No ingreses contraseñas, datos bancarios ni información confidencial o sensible.{" "}
                <Link
                  href="/privacidad"
                  className="text-[#F2EFE9] underline decoration-[#262626] underline-offset-4 transition-colors hover:text-[#E8AD15] hover:decoration-[#E8AD15]"
                >
                  Política de Privacidad
                </Link>
                .
              </p>
            </form>

            {/* Consola de Respuesta */}
            <div aria-live="polite">
            {response ? (
              <div className="border border-[#262626] bg-[#0A0A0A]/85 p-5 font-mono text-sm backdrop-blur-sm sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#1E1E1E] pb-3 text-[11px] uppercase tracking-[0.18em] text-[#A39F98]">
                  <span className="flex items-center gap-2 text-[#F2EFE9]">
                    <span aria-hidden="true" className="h-2 w-2 bg-vermilion animate-vermilion-cursor" />
                    STDOUT // OUTPUT GENERADO
                  </span>
                  <span className="text-mustard">{hasError ? "ERROR" : "STATUS 200"}</span>
                </div>

                <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#F2EFE9]">
                  {renderResponse(response)}
                  {!isLoading ? (
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block h-3.5 w-2 align-middle bg-vermilion animate-vermilion-cursor"
                    />
                  ) : null}
                </div>

                {/* Botón magnético de Google Calendar en #E8AD15 */}
                {!isLoading ? (
                  <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#262626] pt-6 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
                        SIGUIENTE PASO RECOMENDADO
                      </p>
                      <p className="mt-1 font-display text-[1rem] font-semibold text-[#F2EFE9]">
                        Agenda una sesión técnica 1:1 con Andrish
                      </p>
                    </div>

                    <MagneticButton
                      href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Agendar videollamada en Google Calendar (abre en nueva pestaña)"
                      onClick={() => playClick()}
                      onMouseEnter={() => playTick()}
                      className="group inline-flex items-center gap-3 bg-mustard px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
                    >
                      <Calendar size={17} aria-hidden="true" />
                      Agendar videollamada
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </MagneticButton>
                  </div>
                ) : null}
              </div>
            ) : (
              /* Pie discreto cuando aún no hay consulta ejecutada */
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-5 font-mono text-[11px] text-[#A39F98]">
                <span>
                  [IDLE] Escribe una consulta o selecciona un preset para iniciar inferencia.
                </span>
                <MagneticButton
                  href="https://calendar.app.google/c7S6HyPr1TqjiX3w9"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agenda directa en Google Calendar (abre en nueva pestaña)"
                  onClick={() => playClick()}
                  className="inline-flex items-center gap-2 bg-mustard px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-mustard-bright"
                >
                  <Calendar size={14} aria-hidden="true" />
                  Agenda directa
                </MagneticButton>
              </div>
            )}
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
