"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileImage,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useSfx } from "@/components/providers/SfxProvider";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const ALLOWED_EXTENSION_RE = /\.(png|jpe?g|webp)$/i;

const USES_STORAGE_KEY = "andrish_bg_uses";
const FREE_DIRECT_USES = 2;
const HOUSE_AD_SECONDS = 5;
const SUPPORT_CUANTO_URL = "https://cuanto.app/andrishexperience";

const MODEL_OPTIONS = [
  {
    id: "isnet_quint8",
    label: "Rápido",
    detail: "isnet_quint8",
    hint: "Menor RAM y descarga inicial (~40 MB). Ideal para uso diario.",
  },
  {
    id: "isnet_fp16",
    label: "Alta precisión",
    detail: "isnet_fp16",
    hint: "Bordes más finos en cabello y detalles (~80 MB).",
  },
];

const COMPUTE_STAGES = {
  "compute:decode": { label: "Decodificando imagen...", pct: 20 },
  "compute:inference": { label: "Ejecutando segmentación IA...", pct: 55 },
  "compute:mask": { label: "Refinando canal alfa...", pct: 80 },
  "compute:encode": { label: "Codificando PNG transparente...", pct: 95 },
};

const CHECKERBOARD_STYLE = {
  backgroundColor: "#111111",
  backgroundImage:
    "linear-gradient(45deg, #1B1B1B 25%, transparent 25%), " +
    "linear-gradient(-45deg, #1B1B1B 25%, transparent 25%), " +
    "linear-gradient(45deg, transparent 75%, #1B1B1B 75%), " +
    "linear-gradient(-45deg, transparent 75%, #1B1B1B 75%)",
  backgroundSize: "20px 20px",
  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0",
};

function formatMegabytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function buildOutputFilename(originalName) {
  const base = (originalName || "imagen").replace(/\.[^.]+$/, "");
  return `${base}-sin-fondo.png`;
}

function validateImageFile(file) {
  if (!file) return "No se seleccionó ningún archivo.";

  const hasValidType = ALLOWED_MIME_TYPES.has(file.type);
  const hasValidExtension = ALLOWED_EXTENSION_RE.test(file.name || "");
  if (!hasValidType && !hasValidExtension) {
    return "Formato no compatible. Sube una imagen en PNG, JPG o WebP.";
  }

  if (file.size > MAX_FILE_BYTES) {
    return `El archivo pesa ${formatMegabytes(file.size)} y supera el límite máximo de 10 MB.`;
  }

  return null;
}

function readStoredUses() {
  try {
    const raw = window.localStorage.getItem(USES_STORAGE_KEY);
    const parsed = Number.parseInt(raw || "0", 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeStoredUses(nextCount) {
  try {
    window.localStorage.setItem(USES_STORAGE_KEY, String(nextCount));
  } catch {
    // Ignorar errores de almacenamiento (modo privado o cuota bloqueada)
  }
}

function HeroBeforeAfterSample() {
  return (
    <div className="flex h-full flex-col justify-between border border-[#262626] bg-[#111111] p-5 sm:p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-[#F04A1A]">PREVIEW // ANTES · DESPUÉS</span>
          <span className="border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 text-[#D6D2C9]">
            PNG ALFA
          </span>
        </div>

        {/* Muestra visual limpia Antes / Después en SVG/CSS puro */}
        <div className="grid grid-cols-2 border border-[#262626] bg-[#0A0A0A]">
          {/* Lado Antes */}
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-r border-[#262626] bg-gradient-to-br from-[#231B15] via-[#171717] to-[#2B120C] p-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-[#F04A1A]/20 blur-md"
            />
            <svg
              viewBox="0 0 120 120"
              className="relative z-10 h-28 w-28"
              role="img"
              aria-label="Ejemplo de imagen original con fondo de estudio"
            >
              <rect
                x="14"
                y="14"
                width="92"
                height="92"
                fill="none"
                stroke="#262626"
                strokeWidth="1"
              />
              <circle cx="60" cy="44" r="18" fill="#EAE2CE" />
              <path
                d="M28 102 C28 76, 92 76, 92 102 Z"
                fill="#E8AD15"
              />
              <rect x="46" y="40" width="28" height="6" fill="#0A0A0A" />
            </svg>
            <span className="absolute bottom-2 left-2 bg-[#0A0A0A]/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D6D2C9]">
              ANTES
            </span>
          </div>

          {/* Lado Después sobre checkerboard */}
          <div
            style={CHECKERBOARD_STYLE}
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden p-3"
          >
            <svg
              viewBox="0 0 120 120"
              className="relative z-10 h-28 w-28 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
              role="img"
              aria-label="Ejemplo de sujeto recortado sin fondo sobre cuadrícula transparente"
            >
              <circle cx="60" cy="44" r="18" fill="#EAE2CE" />
              <path
                d="M28 102 C28 76, 92 76, 92 102 Z"
                fill="#E8AD15"
              />
              <rect x="46" y="40" width="28" height="6" fill="#0A0A0A" />
            </svg>
            <span className="absolute right-2 bottom-2 border border-[#E8AD15]/50 bg-[#0A0A0A]/95 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#E8AD15]">
              DESPUÉS
            </span>
          </div>
        </div>
      </div>

      <p className="mt-5 border-t border-[#262626] pt-4 text-sm leading-relaxed text-[#D6D2C9]">
        Recorta personas, productos y objetos en segundos con IA WebAssembly
        directo en tu navegador. Obtén un PNG limpio con transparencia real sin
        subir archivos ni pagar suscripciones.
      </p>
    </div>
  );
}

export default function BgRemoverClient() {
  const { playClick, playTick, playConfirm } = useSfx();

  const [model, setModel] = useState("isnet_quint8");
  const [phase, setPhase] = useState("idle"); // idle | downloading | processing | done | error
  const [errorMessage, setErrorMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [fileMeta, setFileMeta] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(null);
  const [resultUrl, setResultUrl] = useState(null);
  const [viewMode, setViewMode] = useState("result"); // result | original

  const [progressPct, setProgressPct] = useState(0);
  const [stageDetail, setStageDetail] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [totalSec, setTotalSec] = useState(null);

  // Contador técnico local + modal House Ad (a partir del uso 3)
  const [usesCount, setUsesCount] = useState(0);
  const [adModalOpen, setAdModalOpen] = useState(false);
  const [adCountdown, setAdCountdown] = useState(HOUSE_AD_SECONDS);
  const [adCoverFailed, setAdCoverFailed] = useState(false);

  const activeFileRef = useRef(null);
  const originalUrlRef = useRef(null);
  const resultUrlRef = useRef(null);
  const runIdRef = useRef(0);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  const pendingJobRef = useRef(null);
  const adDialogRef = useRef(null);
  const adContinueBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    setUsesCount(readStoredUses());
  }, []);

  const revokeUrls = useCallback(({ keepOriginal = false } = {}) => {
    if (!keepOriginal && originalUrlRef.current) {
      URL.revokeObjectURL(originalUrlRef.current);
      originalUrlRef.current = null;
      setOriginalUrl(null);
    }
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
      setResultUrl(null);
    }
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      stopTimer();
      revokeUrls();
    };
  }, [revokeUrls, stopTimer]);

  const executeRemoval = useCallback(
    async (file, selectedModel, { isReprocess = false, incrementUse = false } = {}) => {
      if (incrementUse) {
        const nextUses = readStoredUses() + 1;
        writeStoredUses(nextUses);
        setUsesCount(nextUses);
      }

      const currentRunId = ++runIdRef.current;
      stopTimer();
      setErrorMessage("");
      setTotalSec(null);
      setElapsedSec(0);
      setProgressPct(4);
      setStageDetail("Preparando entorno WebAssembly local...");
      setPhase("processing");

      if (!isReprocess) {
        revokeUrls();
        const nextOriginalUrl = URL.createObjectURL(file);
        originalUrlRef.current = nextOriginalUrl;
        activeFileRef.current = file;
        setOriginalUrl(nextOriginalUrl);
        setFileMeta({
          name: file.name,
          size: file.size,
          outputName: buildOutputFilename(file.name),
        });
      } else {
        revokeUrls({ keepOriginal: true });
      }

      const startTime = performance.now();
      timerRef.current = setInterval(() => {
        if (runIdRef.current !== currentRunId) return;
        setElapsedSec((performance.now() - startTime) / 1000);
      }, 100);

      const fetchBuckets = new Map();

      try {
        // Importación dinámica estrictamente bajo demanda al procesar la imagen.
        const { removeBackground } = await import("@imgly/background-removal");

        if (runIdRef.current !== currentRunId) return;

        const resultBlob = await removeBackground(file, {
          model: selectedModel,
          output: {
            format: "image/png",
            quality: 1,
          },
          progress: (key, current, total) => {
            if (runIdRef.current !== currentRunId) return;

            if (key.startsWith("fetch:")) {
              setPhase("downloading");
              fetchBuckets.set(key, {
                loaded: current,
                total: total > 0 ? total : current,
              });

              let loadedSum = 0;
              let totalSum = 0;
              fetchBuckets.forEach((entry) => {
                loadedSum += entry.loaded;
                totalSum += entry.total;
              });

              const pct =
                totalSum > 0
                  ? Math.min(99, Math.max(5, Math.round((loadedSum / totalSum) * 100)))
                  : 15;
              setProgressPct(pct);

              if (totalSum > 0) {
                setStageDetail(
                  `${formatMegabytes(loadedSum)} / ${formatMegabytes(totalSum)}`
                );
              } else {
                setStageDetail("Obteniendo pesos ONNX y runtime WASM...");
              }
              return;
            }

            if (key.startsWith("compute:")) {
              setPhase("processing");
              const info = COMPUTE_STAGES[key];
              if (info) {
                setStageDetail(info.label);
                setProgressPct(info.pct);
              } else {
                const ratio = total > 0 ? Math.round((current / total) * 100) : 65;
                setProgressPct(Math.min(98, Math.max(25, ratio)));
                setStageDetail("Procesando píxeles localmente...");
              }
            }
          },
        });

        if (runIdRef.current !== currentRunId) return;

        const nextResultUrl = URL.createObjectURL(resultBlob);
        resultUrlRef.current = nextResultUrl;
        setResultUrl(nextResultUrl);
        setViewMode("result");

        const finishedIn = (performance.now() - startTime) / 1000;
        setElapsedSec(finishedIn);
        setTotalSec(finishedIn);
        setProgressPct(100);
        setStageDetail("Completado");
        setPhase("done");
        playConfirm();
      } catch (err) {
        if (runIdRef.current !== currentRunId) return;
        console.error("[BgRemover] Error procesando imagen:", err);
        revokeUrls();
        activeFileRef.current = null;
        setFileMeta(null);
        setErrorMessage(
          "No se pudo procesar la imagen en el navegador. Verifica tu conexión si es la primera descarga del modelo o intenta con otra imagen."
        );
        setPhase("error");
      } finally {
        if (runIdRef.current === currentRunId) {
          stopTimer();
        }
      }
    },
    [playConfirm, revokeUrls, stopTimer]
  );

  const requestProcessFile = useCallback(
    (file, selectedModel) => {
      const validationError = validateImageFile(file);
      if (validationError) {
        setErrorMessage(validationError);
        setPhase((prev) => (prev === "done" ? "done" : "error"));
        return;
      }

      setErrorMessage("");
      const currentUses = readStoredUses();
      setUsesCount(currentUses);

      if (currentUses >= FREE_DIRECT_USES) {
        previousFocusRef.current = document.activeElement;
        pendingJobRef.current = { file, model: selectedModel };
        setAdCountdown(HOUSE_AD_SECONDS);
        setAdModalOpen(true);
        return;
      }

      executeRemoval(file, selectedModel, {
        isReprocess: false,
        incrementUse: true,
      });
    },
    [executeRemoval]
  );

  // Temporizador y gestión de foco del modal House Ad
  useEffect(() => {
    if (!adModalOpen) return undefined;

    const focusTimer = setTimeout(() => {
      adDialogRef.current?.focus();
    }, 20);

    const interval = setInterval(() => {
      setAdCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(focusTimer);
      clearInterval(interval);
    };
  }, [adModalOpen]);

  // Al terminar los 5 segundos, enfocar el botón "Continuar gratis ahora →" si el usuario sigue dentro del diálogo
  useEffect(() => {
    if (adModalOpen && adCountdown === 0) {
      adContinueBtnRef.current?.focus();
    }
  }, [adModalOpen, adCountdown]);

  const cancelAdModal = useCallback(() => {
    playClick();
    pendingJobRef.current = null;
    setAdModalOpen(false);
    if (
      previousFocusRef.current &&
      typeof previousFocusRef.current.focus === "function"
    ) {
      previousFocusRef.current.focus();
    }
  }, [playClick]);

  useEffect(() => {
    if (!adModalOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") {
        cancelAdModal();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [adModalOpen, cancelAdModal]);

  function handleContinueAfterAd() {
    if (adCountdown > 0 || !pendingJobRef.current) return;
    playClick();
    const job = pendingJobRef.current;
    pendingJobRef.current = null;
    setAdModalOpen(false);
    executeRemoval(job.file, job.model, {
      isReprocess: false,
      incrementUse: true,
    });
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    playClick();
    requestProcessFile(file, model);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    if (phase === "downloading" || phase === "processing" || adModalOpen) return;

    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    playClick();
    requestProcessFile(file, model);
  }

  function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (phase !== "downloading" && phase !== "processing" && !adModalOpen) {
      setIsDragging(true);
    }
  }

  function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  }

  function handleModelChange(nextModel) {
    if (nextModel === model) return;
    if (phase === "downloading" || phase === "processing" || adModalOpen) return;
    playTick();
    setModel(nextModel);

    if (activeFileRef.current && phase === "done") {
      executeRemoval(activeFileRef.current, nextModel, {
        isReprocess: true,
        incrementUse: false,
      });
    }
  }

  function handleReset() {
    playClick();
    runIdRef.current += 1;
    stopTimer();
    revokeUrls();
    activeFileRef.current = null;
    setFileMeta(null);
    setErrorMessage("");
    setProgressPct(0);
    setStageDetail("");
    setElapsedSec(0);
    setTotalSec(null);
    setViewMode("result");
    setPhase("idle");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  const isBusy = phase === "downloading" || phase === "processing";

  return (
    <div className="space-y-6">
      {/* Barra superior: Sello de privacidad + Indicador discreto de usos */}
      <div className="flex flex-col justify-between gap-3 border border-[#262626] bg-[#111111] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3 sm:items-center">
          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-[#E8AD15] sm:mt-0"
            aria-hidden="true"
          />
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F2EFE9]">
            100% local en tu navegador · Tus imágenes nunca se suben a ningún servidor
          </p>
        </div>

        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6D2C9]">
          {usesCount < FREE_DIRECT_USES
            ? "PROCESAMIENTO LOCAL // GRATIS"
            : "HERRAMIENTA LOCAL // GRATIS"}
        </span>
      </div>

      {/* Mensaje de error accesible */}
      {errorMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 border border-[#D92B2B] bg-[#D92B2B]/10 p-4 text-[#F2EFE9]"
        >
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0 text-[#F04A1A]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F04A1A]">
              Error de entrada / procesamiento
            </p>
            <p className="text-sm text-[#F2EFE9]">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Workspace en 2 columnas (desktop) / apilado (móvil) en estado inicial o error */}
      {(phase === "idle" || phase === "error") && (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Columna izquierda: Muestra visual Antes / Después + explicación en 2 líneas */}
          <div className="lg:col-span-5">
            <HeroBeforeAfterSample />
          </div>

          {/* Columna derecha: Drag & Drop + selector de precisión + micro-nota legal */}
          <div className="flex flex-col justify-between gap-4 border border-[#262626] bg-[#111111] p-5 sm:p-6 lg:col-span-7">
            {/* Selector de precisión */}
            <div className="flex flex-col justify-between gap-3 border-b border-[#262626] pb-4 sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6D2C9]">
                <Cpu size={14} className="text-[#F04A1A]" aria-hidden="true" />
                <span>
                  Precisión:{" "}
                  <strong className="text-[#F2EFE9]">{model}</strong>
                </span>
              </span>

              <div
                role="group"
                aria-label="Selector de precisión del modelo"
                className="inline-flex shrink-0 items-center gap-1 border border-[#262626] bg-[#0A0A0A] p-1"
              >
                {MODEL_OPTIONS.map((option) => {
                  const active = model === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={active}
                      title={option.hint}
                      onClick={() => handleModelChange(option.id)}
                      className={`rounded-none px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                        active
                          ? "bg-[#E8AD15] font-semibold text-[#0A0A0A]"
                          : "text-[#D6D2C9] hover:text-[#F2EFE9]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zona interactiva Drag & Drop */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`relative flex flex-1 flex-col items-center justify-center rounded-none border-2 border-dashed p-7 text-center transition-colors sm:p-10 ${
                isDragging
                  ? "border-[#E8AD15] bg-[#E8AD15]/5"
                  : "border-[#262626] bg-[#0A0A0A] hover:border-[#8C8984]"
              }`}
            >
              <div className="mx-auto flex max-w-md flex-col items-center space-y-5">
                <div className="flex h-14 w-14 items-center justify-center border border-[#262626] bg-[#111111] text-[#E8AD15]">
                  <Upload size={24} aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F04A1A]">
                    [INPUT // DRAG &amp; DROP]
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#F2EFE9] sm:text-3xl">
                    Arrastra tu imagen aquí
                  </h2>
                  <p className="text-sm leading-relaxed text-[#D6D2C9]">
                    {MODEL_OPTIONS.find((m) => m.id === model)?.hint}
                  </p>
                </div>

                <div className="inline-flex">
                  <input
                    ref={fileInputRef}
                    id="bg-remover-file"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
                    onChange={handleFileChange}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor="bg-remover-file"
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-none bg-[#E8AD15] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#F04A1A]"
                  >
                    <FileImage size={15} aria-hidden="true" />
                    Seleccionar imagen
                  </label>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D6D2C9]">
                  JPG, PNG, WEBP · máx. 10 MB
                </p>
              </div>
            </div>

            {/* Micro-nota legal */}
            <p className="text-center font-mono text-[11px] leading-relaxed text-[#D6D2C9]">
              Tus imágenes nunca salen de tu dispositivo. Al usar esta herramienta
              aceptas nuestros{" "}
              <Link
                href="/terminos"
                className="text-[#E8AD15] underline underline-offset-4 transition-colors hover:text-[#F04A1A]"
              >
                Términos
              </Link>{" "}
              y{" "}
              <Link
                href="/privacidad"
                className="text-[#E8AD15] underline underline-offset-4 transition-colors hover:text-[#F04A1A]"
              >
                Política de Privacidad
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      {/* Estado DOWNLOADING / PROCESSING */}
      {isBusy && (
        <section
          aria-live="polite"
          aria-busy="true"
          className="border border-[#262626] bg-[#111111] p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-center">
            {originalUrl && (
              <div className="relative aspect-square w-full overflow-hidden border border-[#262626] bg-[#0A0A0A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={originalUrl}
                  alt="Vista previa de la imagen original en proceso"
                  className="h-full w-full object-contain opacity-65"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-[#262626] bg-[#0A0A0A]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D6D2C9]">
                  {fileMeta?.name}
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E8AD15]">
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  <span>
                    {phase === "downloading"
                      ? "Descargando modelo IA local (solo la primera vez)..."
                      : "Eliminando fondo..."}
                  </span>
                </div>

                <span className="tabular font-mono text-xs uppercase tracking-[0.14em] text-[#F2EFE9]">
                  {elapsedSec.toFixed(1)} s
                </span>
              </div>

              <div className="space-y-2">
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPct}
                  aria-label={
                    phase === "downloading"
                      ? "Descargando modelo IA local"
                      : "Eliminando fondo"
                  }
                  className="h-3 w-full border border-[#262626] bg-[#0A0A0A]"
                >
                  <div
                    className={`h-full transition-all duration-200 ${
                      phase === "downloading" ? "bg-[#F04A1A]" : "bg-[#E8AD15]"
                    }`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#D6D2C9]">
                  <span>{stageDetail}</span>
                  <span className="tabular font-semibold text-[#F2EFE9]">
                    {progressPct}%
                  </span>
                </div>
              </div>

              <p className="border-l-2 border-[#F04A1A] pl-3 text-xs leading-relaxed text-[#D6D2C9]">
                Todo el cálculo ocurre en tu CPU/GPU mediante WebAssembly y ONNX Runtime.
                No cierres esta pestaña mientras finaliza la inferencia.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Estado DONE: Resultado sobre checkerboard oscuro */}
      {phase === "done" && resultUrl && originalUrl && (
        <section
          aria-label="Resultado de eliminación de fondo"
          className="space-y-6 border border-[#262626] bg-[#111111] p-4 sm:p-6"
        >
          {/* Barra superior de controles de vista + precisión */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#262626] pb-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Modo de visualización"
                className="inline-flex border border-[#262626] bg-[#0A0A0A] p-1"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === "original"}
                  onClick={() => {
                    playTick();
                    setViewMode("original");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-none px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "original"
                      ? "bg-[#EAE2CE] font-semibold text-[#0A0A0A]"
                      : "text-[#D6D2C9] hover:text-[#F2EFE9]"
                  }`}
                >
                  <Eye size={13} aria-hidden="true" />
                  Original
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "result"}
                  onClick={() => {
                    playTick();
                    setViewMode("result");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-none px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "result"
                      ? "bg-[#E8AD15] font-semibold text-[#0A0A0A]"
                      : "text-[#D6D2C9] hover:text-[#F2EFE9]"
                  }`}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  Sin fondo
                </button>
              </div>

              {totalSec !== null && (
                <span className="tabular border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#D6D2C9]">
                  Procesado en{" "}
                  <strong className="text-[#E8AD15]">{totalSec.toFixed(2)} s</strong>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Cambiar precisión y reprocesar"
                className="inline-flex items-center gap-1 border border-[#262626] bg-[#0A0A0A] p-1"
              >
                {MODEL_OPTIONS.map((option) => {
                  const active = model === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleModelChange(option.id)}
                      className={`rounded-none px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? "bg-[#F04A1A] font-semibold text-[#0A0A0A]"
                          : "text-[#D6D2C9] hover:text-[#F2EFE9]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] text-[#D6D2C9]">
                {fileMeta?.name} ({formatMegabytes(fileMeta?.size || 0)})
              </span>
            </div>
          </div>

          {/* Lienzo de resultado sobre checkerboard oscuro */}
          <div
            style={viewMode === "result" ? CHECKERBOARD_STYLE : undefined}
            className="relative flex min-h-[320px] items-center justify-center overflow-hidden border border-[#262626] bg-[#0A0A0A] p-4 sm:min-h-[440px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={viewMode === "result" ? resultUrl : originalUrl}
              alt={
                viewMode === "result"
                  ? "Imagen procesada sin fondo sobre cuadrícula de transparencia"
                  : "Imagen original subida por el usuario"
              }
              className="max-h-[540px] w-auto max-w-full object-contain"
            />

            <span className="pointer-events-none absolute top-3 left-3 border border-[#262626] bg-[#0A0A0A]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2EFE9]">
              {viewMode === "result" ? "ALPHA // PNG TRANSPARENTE" : "SOURCE // ORIGINAL"}
            </span>
          </div>

          {/* Acciones finales */}
          <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-none border border-[#262626] bg-transparent px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#F04A1A] hover:text-[#F04A1A]"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Procesar otra imagen
            </button>

            <a
              href={resultUrl}
              download={fileMeta?.outputName || "imagen-sin-fondo.png"}
              onClick={() => playClick()}
              className="inline-flex items-center justify-center gap-2.5 rounded-none bg-[#E8AD15] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
            >
              <Download size={15} aria-hidden="true" />
              Descargar PNG
            </a>
          </div>
        </section>
      )}

      {/* Modal House Ad (a partir del uso 3: 5 segundos) */}
      {adModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/90 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="house-ad-title"
        >
          <div
            ref={adDialogRef}
            tabIndex={-1}
            className="relative w-full max-w-xl rounded-none border border-[#262626] bg-[#111111] text-[#F2EFE9] outline-none"
          >
            {/* Cabecera del modal */}
            <div className="flex items-center justify-between border-b border-[#262626] bg-[#0A0A0A] px-5 py-3.5 sm:px-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8AD15]">
                HERRAMIENTA 100% LOCAL · SIN SERVIDORES
              </span>

              <button
                type="button"
                onClick={cancelAdModal}
                aria-label="Cancelar y cerrar aviso"
                className="flex h-8 w-8 items-center justify-center rounded-none border border-[#262626] text-[#D6D2C9] transition-colors hover:border-[#F04A1A] hover:text-[#F04A1A]"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {/* Tarjeta destacada House Ad */}
            <div className="space-y-5 p-5 sm:p-6">
              <div className="border border-[#0A0A0A] bg-[#EAE2CE] p-5 text-[#0A0A0A]">
                <div className="grid gap-4 sm:grid-cols-[156px_1fr] sm:items-center">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A]/25 bg-[#DDD4BD] sm:aspect-square">
                    {!adCoverFailed ? (
                      <Image
                        src="/store/zero-subscription-stack.jpg"
                        alt="Portada de Zero-Subscription Creator and AI Stack v1.0"
                        fill
                        sizes="180px"
                        onError={() => setAdCoverFailed(true)}
                        className="rounded-none object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-2 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A]">
                        CREATOR KIT // v1.0
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D92B2B]">
                      RECURSO RECOMENDADO // PAGO ÚNICO
                    </p>
                    <h2
                      id="house-ad-title"
                      className="font-display text-xl font-bold leading-tight text-[#0A0A0A] sm:text-2xl"
                    >
                      Zero-Subscription Creator &amp; AI Stack [v1.0]
                    </h2>
                    <div className="flex items-baseline gap-2.5 font-mono">
                      <span className="tabular text-2xl font-bold text-[#0A0A0A]">
                        $12.99
                      </span>
                      <span className="tabular text-sm text-[#0A0A0A]/75 line-through">
                        $25.99
                      </span>
                    </div>
                    <Link
                      href="/store/zero-subscription-stack"
                      onClick={() => playClick()}
                      className="inline-flex items-center gap-2 rounded-none bg-[#E8AD15] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:bg-[#F2B705]"
                    >
                      <span>Ver el Stack completo →</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Botón de continuación con cuenta regresiva de 5s */}
              <div className="space-y-3">
                <button
                  ref={adContinueBtnRef}
                  type="button"
                  disabled={adCountdown > 0}
                  onClick={handleContinueAfterAd}
                  className="flex w-full items-center justify-center gap-2 rounded-none border border-[#262626] bg-[#0A0A0A] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors enabled:border-[#F04A1A] enabled:bg-[#F04A1A] enabled:text-[#0A0A0A] enabled:hover:bg-[#E8AD15] enabled:hover:border-[#E8AD15] disabled:cursor-not-allowed disabled:text-[#D6D2C9] disabled:opacity-80"
                >
                  {adCountdown > 0 ? (
                    <span>Continuar gratis en {adCountdown}s...</span>
                  ) : (
                    <>
                      <span>Continuar gratis ahora →</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <a
                    href={SUPPORT_CUANTO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D6D2C9] underline underline-offset-4 transition-colors hover:text-[#E8AD15]"
                  >
                    <span>¿Te ahorró tiempo? Apoya este proyecto en Cuanto</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
