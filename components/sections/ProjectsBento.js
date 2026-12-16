"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  ArrowRight,
  ShieldAlert,
  Eye,
  Lock,
  Unlock,
  Play,
  ExternalLink,
  Code2,
  Film,
} from "lucide-react";
import SectionShell from "@/components/ui/SectionShell";
import ProjectModal from "@/components/ui/ProjectModal";
import { useSfx } from "@/components/providers/SfxProvider";

const FILTERS = [
  { id: "ALL", label: "TODOS" },
  { id: "AI", label: "IA & AUTOMATIZACIÓN" },
  { id: "CYBER", label: "CIBERSEGURIDAD & OSINT" },
  { id: "MEDIA", label: "AUDIOVISUAL & WEB" },
];

const PIPELINE_STEPS = [
  {
    id: "script",
    code: "01",
    title: "Guion",
    engine: "LLM_HOOK_PARSER",
    command: "generate_script(niche='cyber-tech', hook_window='2.8s')",
    output: "Gancho + estructura de retención generada en JSON estricto.",
  },
  {
    id: "assets",
    code: "02",
    title: "Assets",
    engine: "SYNC_MEDIA_FETCH",
    command: "sync_assets(voice='eleven_es', broll='editorial_4k', captions='word_ts')",
    output: "Locución, B-roll curado y subtítulos sincronizados por palabra.",
  },
  {
    id: "render",
    code: "03",
    title: "Render automático",
    engine: "CODE_VIDEO_COMP",
    command: "render_reel(preset='1080x1920_60fps', lut='cyber_analog', out='reel_v2.mp4')",
    output: "MP4 vertical exportado y listo para publicación programada.",
  },
];

const OSINT_METHODOLOGY = [
  {
    code: "M-01",
    title: "Superficie de ataque",
    redactedLabel: "██████████ ██ ██████",
    detail: "Enumeración pasiva de subdominios, puertos expuestos, certificados y fuga de metadatos.",
  },
  {
    code: "M-02",
    title: "Correlación de fuentes abiertas",
    redactedLabel: "███████████ ██ ███████",
    detail: "Pivoteo SOCMINT, registros DNS históricos, credenciales filtradas y huellas técnicas.",
  },
  {
    code: "M-03",
    title: "Mitigación accionable",
    redactedLabel: "██████████ ██████████",
    detail: "Reporte ejecutivo priorizado por riesgo y plan directo de hardening.",
  },
];

const VSL_STORYBOARD = [
  {
    step: "BEAT 01 // HOOK",
    time: "00:00 – 00:04",
    label: "Disrupción de patrón",
    detail: "Apertura sensorial y promesa clínica sin fricción visual en los primeros 3 segundos.",
  },
  {
    step: "BEAT 02 // PROBLEMA",
    time: "00:04 – 00:22",
    label: "Tensión narrativa",
    detail: "Ritmo contenido con tipografía editorial en papel cálido y diseño sonoro orgánico.",
  },
  {
    step: "BEAT 03 // PRUEBA",
    time: "00:22 – 00:48",
    label: "Autoridad Delita Wellness",
    detail: "Integración de producto, textura real y credibilidad visual de marca.",
  },
  {
    step: "BEAT 04 // CONVERSIÓN",
    time: "00:48 – 01:05",
    label: "Cierre directo a CTA",
    detail: "Transición limpia hacia oferta principal optimizada para tráfico de pauta.",
  },
];

const REELS = [
  {
    id: "DOg4_pGj1Uj",
    title: "Ciberseguridad en el día a día",
    stat: "8,000,000",
    statLabel: "VISTAS ORGÁNICAS",
    tag: "REELS // RETENCIÓN",
    embedUrl: "https://www.instagram.com/p/DOg4_pGj1Uj/embed",
    breakdown:
      "Ritmo acelerado con cortes precisos en los primeros 3 segundos. Se eliminaron silencios, se aplicó colorimetría contrastada y subtítulos dinámicos de alta retención.",
  },
  {
    id: "DbtUZM4h8-4",
    title: "Edición para Influencers — Winnie Suku",
    stat: "179,500",
    statLabel: "SEGUIDORES EN LA CUENTA",
    tag: "MOTION // INFLUENCERS",
    embedUrl: "https://www.instagram.com/p/DbtUZM4h8-4/embed",
    breakdown:
      "Agilización narrativa mediante motion graphics, subtítulos fluidos y velocidad de progresión orientada a retención vertical.",
  },
  {
    id: "1CszNgf54LlVMnSiRzuKNCori3Omiw3MP",
    title: "Tracking & Enmascaramiento Técnico",
    stat: "TOP 1%",
    statLabel: "RETENCIÓN VISUAL",
    tag: "VFX // B-ROLL",
    embedUrl: "https://drive.google.com/file/d/1CszNgf54LlVMnSiRzuKNCori3Omiw3MP/preview",
    breakdown:
      "Transiciones fluidas con enmascaramiento, tracking de movimiento e integración de gráficos técnicos sobre B-roll sin perder el hilo narrativo.",
  },
];

const WEB_PROJECTS = [
  {
    id: "psikomover",
    title: "Psikomover",
    client: "CLÍNICA DE PSICOLOGÍA",
    description:
      "Plataforma digital enfocada en servicios de salud mental. Arquitectura responsiva diseñada para accesibilidad, tiempos de carga rápidos y confianza clínica.",
    link: "https://psikomover.netlify.app",
    tech: ["UI/UX", "Frontend", "Responsive", "SEO"],
    wireframeLines: ["HERO // ACCESIBILIDAD", "SERVICIOS_CLÍNICOS", "AGENDAMIENTO"],
  },
  {
    id: "sarahs-place",
    title: "Sarah's Place",
    client: "BAKERY & GASTRONOMÍA",
    description:
      "Sitio web interactivo de alto impacto visual para negocio gastronómico. Estructurado para destacar identidad de marca, catálogo y conversión directa.",
    link: "https://sarahsplace.netlify.app",
    tech: ["Web Design", "HTML/CSS/JS", "Performance", "Branding"],
    wireframeLines: ["CATÁLOGO // PRODUCTOS", "IDENTIDAD_EDITORIAL", "PEDIDOS_DIRECTOS"],
  },
];

export default function ProjectsBento() {
  const [filter, setFilter] = useState("ALL");
  const [activeStep, setActiveStep] = useState(PIPELINE_STEPS[0]);
  const [cyanFlash, setCyanFlash] = useState(false);
  const [osintRevealed, setOsintRevealed] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const { playClick, playTick } = useSfx();

  function handleFilterChange(nextFilter) {
    if (nextFilter === filter) return;
    playClick();
    setFilter(nextFilter);
  }

  function handlePipelineSelect(step) {
    playTick();
    setActiveStep(step);
    setCyanFlash(true);
    setTimeout(() => setCyanFlash(false), 260);
  }

  const showAI = filter === "ALL" || filter === "AI";
  const showCyber = filter === "ALL" || filter === "CYBER";
  const showMedia = filter === "ALL" || filter === "MEDIA";

  return (
    <SectionShell
      id="proyectos"
      index="01"
      eyebrow="Archivo de Sistemas & Producción"
      title="Trabajo diseñado para"
      italicWord="ejecutar."
      tone="mustard"
    >
      {/* Barra de Filtros con layoutId de Framer Motion (Nivel 2: texto + línea inferior 2px) */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-hairline bg-[#0A0A0A]/85 px-3 py-3 backdrop-blur-sm">
        <div
          role="tablist"
          aria-label="Filtrar proyectos por disciplina"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                onMouseEnter={() => playTick()}
                className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "font-semibold text-[#F2EFE9]"
                    : "text-[#A39F98] hover:text-[#F2EFE9]"
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="bento-filter-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-vermilion"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A39F98]">
          [HANDLE: @AndrishExperience]
        </span>
      </div>

      {/* Bento Grid Asimétrico */}
      <motion.div layout className="grid gap-5 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {/* ==============================================================
              1. AGENTE IA DE VIDEO PARA INSTAGRAM (v2.0) — Engineering Lab / CLI
             ============================================================== */}
          {showAI ? (
            <motion.article
              key="card-ai-video-agent"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative flex flex-col justify-between border border-hairline bg-[#0A0A0A]/85 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7"
            >
              {/* Micro-flash cian técnico breve en #88E5F2 al cambiar de paso */}
              {cyanFlash ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-flash/80 bg-flash/5 animate-cyan-flash"
                />
              ) : null}

              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 border border-mustard/60 bg-mustard/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mustard">
                    <span className="h-1.5 w-1.5 bg-vermilion animate-vermilion-cursor" />
                    v2.0 // CODE-DRIVEN
                  </span>

                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A39F98]">
                    LAB // AUTOMATION PIPELINE
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F2EFE9] sm:text-3xl">
                  Agente IA de Video para{" "}
                  <span className="font-serif font-normal italic text-mustard">
                    Instagram
                  </span>
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A39F98]">
                  Sistema automatizado orientado a código que transforma una idea o tendencia en
                  un Reel vertical renderizado con voz, B-roll y subtítulos sincronizados sin
                  intervención manual en timeline.
                </p>

                {/* Diagrama de flujo técnico interactivo */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A39F98]">
                    FLUJO DE EJECUCIÓN (CLIC PARA INSPECCIONAR NODO)
                  </p>
                  <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                    {PIPELINE_STEPS.map((step, idx) => {
                      const isStepActive = activeStep.id === step.id;
                      return (
                        <div key={step.id} className="contents">
                          <button
                            type="button"
                            aria-pressed={isStepActive}
                            onClick={() => handlePipelineSelect(step)}
                            className={`flex flex-col items-start border p-3 text-left transition-colors ${
                              isStepActive
                                ? "border-vermilion bg-[#161210]"
                                : "border-hairline bg-[#111111] hover:border-muted"
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] uppercase tracking-widest ${
                                isStepActive ? "text-vermilion" : "text-[#A39F98]"
                              }`}
                            >
                              {step.code} // {step.engine}
                            </span>
                            <span className="mt-1 font-display text-sm font-bold text-[#F2EFE9]">
                              {step.title}
                            </span>
                          </button>
                          {idx < PIPELINE_STEPS.length - 1 ? (
                            <ArrowRight
                              size={14}
                              className="hidden text-mustard sm:block"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bloque de Terminal Estilizado */}
                <div className="mt-5 border border-[#262626] bg-[#060606] p-4 font-mono text-xs">
                  <div className="mb-3 flex items-center justify-between border-b border-[#1E1E1E] pb-2 text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
                    <span className="flex items-center gap-2 text-[#F2EFE9]">
                      <Terminal size={12} className="text-vermilion" aria-hidden="true" />
                      agent-video-cli — bash
                    </span>
                    <span className="text-mustard">EXIT 0</span>
                  </div>

                  <p className="text-[#F2EFE9]">
                    <span className="text-vermilion">$</span> {activeStep.command}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-mustard">
                    <span>&gt;</span>
                    <span>{activeStep.output}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-2 bg-vermilion animate-vermilion-cursor"
                    />
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <div className="flex flex-wrap gap-2">
                  {["Python", "LLM Agents", "FFmpeg", "Code-Driven"].map((tag) => (
                    <span
                      key={tag}
                      className="border border-hairline bg-[#111111] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#A39F98]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Explorar arquitectura del Agente IA de Video para Instagram"
                  onClick={() => {
                    playClick();
                    setModalProject({
                      title: "Agente IA de Video para Instagram",
                      italicTitle: "(v2.0)",
                      badge: "v2.0 // CODE-DRIVEN ARCHITECTURE",
                      subtitle: "IA & AUTOMATIZACIÓN — PIPELINE END-TO-END",
                      theme: "dark",
                      description:
                        "Arquitectura modular que automatiza la producción de contenido vertical de alto ritmo: desde la investigación y guionización con LLM hasta la sincronización de assets y render programático.",
                      bullets: [
                        "Generación de guion optimizado para retención en los primeros 3 segundos.",
                        "Orquestación automatizada de voz, B-roll contextual y subtítulos palabra por palabra.",
                        "Render reproducible vía código sin edición manual repetitiva.",
                      ],
                      tags: ["Python", "FFmpeg", "LLM Orchestration", "Instagram Reels"],
                    });
                  }}
                  className="inline-flex items-center gap-2 border border-hairline bg-transparent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-mustard hover:bg-mustard hover:text-[#0A0A0A]"
                >
                  <Code2 size={14} aria-hidden="true" />
                  Explorar arquitectura →
                </button>
              </div>
            </motion.article>
          ) : null}

          {/* ==============================================================
              2. OPERACIONES OSINT (CLIENTES NDA) — Dossier Clasificado
             ============================================================== */}
          {showCyber ? (
            <motion.article
              key="card-osint-nda"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onMouseEnter={() => {
                playTick();
                setOsintRevealed(true);
              }}
              onMouseLeave={() => setOsintRevealed(false)}
              className="relative flex flex-col justify-between border border-crimson/50 bg-[#0A0A0A]/85 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 border border-crimson bg-[#9E1C1C] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2EFE9]">
                    <ShieldAlert size={12} aria-hidden="true" />
                    [CLIENT: REDACTED]
                  </span>
                  <span className="border border-crimson/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F45B5B]">
                    NDA // TLP:AMBER
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F2EFE9] sm:text-3xl">
                  Operaciones{" "}
                  <span className="font-serif font-normal italic text-crimson">
                    OSINT
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A39F98]">
                  Inteligencia de fuentes abiertas y auditoría de exposición para clientes bajo
                  acuerdo de confidencialidad. Pasa el cursor o pulsa para desclasificar la
                  metodología.
                </p>

                {/* Micro-interacción Redacted / Reveal estilo animata.design */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F45B5B]">
                      METODOLOGÍA OPERATIVA
                    </span>
                    <button
                      type="button"
                      aria-expanded={osintRevealed}
                      onClick={() => {
                        playClick();
                        setOsintRevealed((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#F2EFE9] underline decoration-crimson underline-offset-4"
                    >
                      {osintRevealed ? <Unlock size={11} aria-hidden="true" /> : <Lock size={11} aria-hidden="true" />}
                      {osintRevealed ? "OCULTAR" : "DESCLASIFICAR"}
                    </button>
                  </div>

                  {OSINT_METHODOLOGY.map((item) => (
                    <div
                      key={item.code}
                      className="relative overflow-hidden border border-crimson/35 bg-[#090707] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#F45B5B]">
                          {item.code}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39F98]">
                          {osintRevealed ? "DECLASSIFIED" : "CLASSIFIED"}
                        </span>
                      </div>

                      <p className="mt-1 font-display text-sm font-bold text-[#F2EFE9]">
                        {osintRevealed ? (
                          item.title
                        ) : (
                          <span className="inline-block bg-[#9E1C1C]/35 px-1.5 font-mono text-xs tracking-widest text-[#F45B5B]">
                            {item.redactedLabel}
                          </span>
                        )}
                      </p>

                      <p
                        className={`mt-1 text-xs leading-relaxed transition-all duration-300 ${
                          osintRevealed
                            ? "text-[#F2EFE9] opacity-100"
                            : "select-none text-transparent opacity-40 blur-[3px]"
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-crimson/25 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["Wireshark", "Linux", "Python", "SOCMINT"].map((tool) => (
                    <span
                      key={tool}
                      className="border border-crimson/30 bg-[#140D0D] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2B8B8]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Ver dossier de Operaciones OSINT"
                  onClick={() => {
                    playClick();
                    setModalProject({
                      title: "Operaciones OSINT",
                      italicTitle: "(Clientes NDA)",
                      badge: "CLASSIFIED DOSSIER // [CLIENT: REDACTED]",
                      subtitle: "CIBERSEGURIDAD & INTELIGENCIA DE FUENTES ABIERTAS",
                      theme: "crimson",
                      description:
                        "Evaluaciones de exposición digital y trazabilidad en fuentes abiertas ejecutadas bajo estrictos acuerdos de no divulgación (NDA). El objetivo es anticipar vectores antes de que sean explotables.",
                      bullets: [
                        "Mapeo completo de superficie de ataque externa: dominios, DNS, certificados y fugas en repositorios.",
                        "Correlación SOCMINT y verificación de exposición de ejecutivos e infraestructura.",
                        "Entrega de informe técnico + matriz de mitigación accionable.",
                      ],
                      tags: ["OSINT", "Wireshark", "PowerShell", "Network Analysis", "NDA"],
                    });
                  }}
                  className="group/btn inline-flex items-center gap-2 border border-crimson/60 bg-transparent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-crimson hover:bg-[#9E1C1C] hover:text-[#F2EFE9]"
                >
                  <Eye size={14} aria-hidden="true" className="text-[#F45B5B] transition-colors group-hover/btn:text-[#F2EFE9]" />
                  Ver dossier →
                </button>
              </div>
            </motion.article>
          ) : null}

          {/* ==============================================================
              3. VSL — DELITA WELLNESS — Contraste Editorial Papel Cálido (#EAE2CE)
             ============================================================== */}
          {showMedia ? (
            <motion.article
              key="card-delita-vsl"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col justify-between border border-[#0A0A0A] bg-paper p-6 text-[#0A0A0A] sm:p-8 lg:col-span-6"
            >
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/15 pb-3">
                  <span className="bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper">
                    EDITORIAL CONTRAST // VSL
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E1C1C]">
                    CONVERSIÓN &amp; NARRATIVA
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold leading-none tracking-tight text-[#0A0A0A] sm:text-4xl">
                  VSL — Delita{" "}
                  <span className="font-serif font-normal italic text-crimson">
                    Wellness
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#0A0A0A]/80">
                  Video Sales Letter diseñado para maximizar retención y confianza clínica:
                  equilibrio entre ritmo audiovisual de pauta, diseño sonoro orgánico y
                  storytelling enfocado en conversión.
                </p>

                {/* Preview visual tipo tira de storyboard / curva de retención */}
                <div className="mt-6 border border-[#0A0A0A]/25 bg-[#F4EEE0] p-4">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A]/80">
                    <span>[TIMELINE // 01:05 MASTER]</span>
                    <span className="font-bold text-[#9E1C1C]">HOOK → PRUEBA → CTA</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {VSL_STORYBOARD.map((beat, idx) => (
                      <div
                        key={beat.step}
                        className="border border-[#0A0A0A]/20 bg-paper p-2.5"
                      >
                        <div className="mb-2 flex items-center justify-between font-mono text-[9px] text-[#9E1C1C]">
                          <span>0{idx + 1}</span>
                          <span>{beat.time.split(" ")[0]}</span>
                        </div>
                        <div
                          className="mb-2 h-1.5 bg-[#0A0A0A]"
                          style={{ width: `${95 - idx * 14}%` }}
                        />
                        <p className="font-display text-[11px] font-bold leading-tight text-[#0A0A0A]">
                          {beat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0A0A0A]/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["VSL", "Sound Design", "Color Grading", "Retención"].map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#0A0A0A]/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Explorar caso de estudio VSL — Delita Wellness"
                  onClick={() => {
                    playClick();
                    setModalProject({
                      title: "VSL — Delita",
                      italicTitle: "Wellness",
                      badge: "EDITORIAL CASE // VIDEO SALES LETTER",
                      subtitle: "AUDIOVISUAL & CONVERSIÓN — DIRECCIÓN Y POSTPRODUCCIÓN",
                      theme: "paper",
                      storyboard: VSL_STORYBOARD,
                      description:
                        "Producción y postproducción integral de Video Sales Letter para Delita Wellness. Estructurado por beats de retención para sostener la atención desde el primer frame y guiar al espectador hacia la acción.",
                      bullets: [
                        "Hook visual y narrativo calibrado para los primeros 3 segundos.",
                        "Diseño sonoro sutil y tipografía editorial para reforzar credibilidad.",
                        "Cortes orientados a respuesta directa y pauta de conversión.",
                      ],
                      tags: ["Delita Wellness", "VSL", "Postproducción", "Conversión"],
                    });
                  }}
                  className="inline-flex items-center gap-2 border border-[#0A0A0A]/50 bg-transparent px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-paper"
                >
                  <Film size={14} aria-hidden="true" />
                  Explorar caso →
                </button>
              </div>
            </motion.article>
          ) : null}

          {/* ==============================================================
              4 & 5. PROYECTOS WEB ANTERIORES: PSIKOMOVER & SARAH'S PLACE
             ============================================================== */}
          {showMedia
            ? WEB_PROJECTS.map((web, idx) => (
                <motion.article
                  key={web.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="group flex flex-col justify-between border border-hairline bg-[#0A0A0A]/85 p-6 backdrop-blur-sm transition-colors hover:border-mustard lg:col-span-3"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
                      <span>WEB // 0{idx + 1}</span>
                      <span className="text-mustard">LIVE</span>
                    </div>

                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                      {web.client}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F2EFE9]">
                      {web.title}
                    </h3>

                    {/* Mini blueprint preview en lugar de caja vacía */}
                    <div className="mt-4 space-y-1.5 border border-hairline bg-[#080808] p-3">
                      {web.wireframeLines.map((line, i) => (
                        <div
                          key={line}
                          className="flex items-center justify-between border border-[#1B1B1B] bg-[#111111] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-[#A39F98]"
                        >
                          <span>{line}</span>
                          <span className="text-mustard">0{i + 1}</span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-[#A39F98]">
                      {web.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-hairline pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {web.tech.map((t) => (
                        <span
                          key={t}
                          className="border border-hairline px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A39F98]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href={web.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar sitio ${web.title} (abre en nueva pestaña)`}
                      onClick={() => playClick()}
                      className="inline-flex w-full items-center justify-between border border-hairline bg-transparent px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors group-hover:border-mustard group-hover:text-mustard"
                    >
                      <span>Visitar sitio</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              ))
            : null}

          {/* ==============================================================
              6. ARCHIVO AUDIOVISUAL & REELS (@AndrishExperience)
             ============================================================== */}
          {showMedia ? (
            <motion.article
              key="card-reels-vault"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="border border-hairline bg-[#0A0A0A]/85 p-6 backdrop-blur-sm sm:p-8 lg:col-span-12"
            >
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                    AUDIOVISUAL &amp; POSTPRODUCCIÓN // @AndrishExperience
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                    Cada corte defiende{" "}
                    <span className="font-serif font-normal italic text-mustard">
                      una idea.
                    </span>
                  </h3>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A39F98]">
                  REPRODUCCIÓN BAJO DEMANDA PARA RENDIMIENTO MÓVIL
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {REELS.map((reel, idx) => (
                  <div
                    key={reel.id}
                    className="group relative flex flex-col justify-between overflow-hidden border border-hairline bg-[#0A0A0A]/85 p-5 backdrop-blur-sm transition-colors hover:border-mustard"
                  >
                    {/* Efecto sutil de barrido editorial en hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-mustard opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div>
                      <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#A39F98]">
                        <span>{reel.tag}</span>
                        <span>[0{idx + 1}]</span>
                      </div>

                      <div className="mb-4 flex items-baseline gap-2 border-l-2 border-vermilion pl-3">
                        <span className="font-display text-3xl font-bold tabular text-[#F2EFE9]">
                          {reel.stat}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39F98]">
                          {reel.statLabel}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-[#F2EFE9]">
                        {reel.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#A39F98]">
                        {reel.breakdown}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label={`Reproducir Reel: ${reel.title}`}
                      onClick={() => {
                        playClick();
                        setModalProject({
                          title: reel.title,
                          badge: reel.tag,
                          subtitle: `${reel.stat} ${reel.statLabel} // @AndrishExperience`,
                          theme: "dark",
                          embedUrl: reel.embedUrl,
                          description: reel.breakdown,
                          tags: ["Edición Vertical", "Retención", "Postproducción"],
                        });
                      }}
                      className="mt-5 inline-flex items-center justify-between border border-hairline bg-transparent px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-vermilion hover:bg-vermilion hover:text-[#0A0A0A]"
                    >
                      <span>Reproducir Reel</span>
                      <Play size={13} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.article>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Modal limpio de preview */}
      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </SectionShell>
  );
}
