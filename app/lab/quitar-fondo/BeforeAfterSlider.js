"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

const CHECKERBOARD_STYLE = {
  backgroundColor: "#111111",
  backgroundImage:
    "linear-gradient(45deg, #1E1E1E 25%, transparent 25%), " +
    "linear-gradient(-45deg, #1E1E1E 25%, transparent 25%), " +
    "linear-gradient(45deg, transparent 75%, #1E1E1E 75%), " +
    "linear-gradient(-45deg, transparent 75%, #1E1E1E 75%)",
  backgroundSize: "18px 18px",
  backgroundPosition: "0 0, 0 9px, 9px -9px, -9px 0",
};

function SubjectArtwork() {
  return (
    <svg
      viewBox="0 0 360 240"
      className="h-full w-full max-w-[340px]"
      aria-hidden="true"
    >
      {/* Sombra sutil debajo del objeto */}
      <ellipse cx="180" cy="204" rx="74" ry="10" fill="rgba(0,0,0,0.35)" />

      {/* Cámara / Módulo Cyber-Analog estilizado */}
      <rect
        x="96"
        y="74"
        width="168"
        height="112"
        fill="#141414"
        stroke="#F2EFE9"
        strokeWidth="2.5"
      />
      <rect x="116" y="54" width="62" height="20" fill="#F04A1A" />
      <rect x="218" y="62" width="28" height="12" fill="#E8AD15" />

      {/* Lente central */}
      <circle
        cx="180"
        cy="130"
        r="40"
        fill="#0A0A0A"
        stroke="#EAE2CE"
        strokeWidth="3"
      />
      <circle
        cx="180"
        cy="130"
        r="27"
        fill="#1E1E1E"
        stroke="#E8AD15"
        strokeWidth="2"
      />
      <circle cx="180" cy="130" r="12" fill="#0A0A0A" />
      <circle cx="172" cy="122" r="4" fill="#F2EFE9" opacity="0.85" />

      {/* Detalle visor / sensor */}
      <rect x="112" y="90" width="20" height="10" fill="#EAE2CE" />
      <circle cx="242" cy="95" r="5" fill="#F04A1A" />
    </svg>
  );
}

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  function updateFromClientX(clientX) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, Math.round(rawPct)));
    setPosition(clamped);
  }

  function handlePointerDown(event) {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event) {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  }

  function handlePointerUp() {
    draggingRef.current = false;
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => Math.max(6, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => Math.min(94, prev + 5));
    }
  }

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Comparador interactivo antes y después de quitar el fondo"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={position}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-none border-2 border-[#0A0A0A] bg-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04A1A]"
      >
        {/* Capa base: DESPUÉS (sobre cuadrícula de transparencia) */}
        <div
          style={CHECKERBOARD_STYLE}
          className="absolute inset-0 flex items-center justify-center p-6"
        >
          <SubjectArtwork />
          <span className="pointer-events-none absolute right-3 bottom-3 border border-[#E8AD15]/60 bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8AD15]">
            DESPUÉS // SIN FONDO
          </span>
        </div>

        {/* Capa recortada: ANTES (escena con fondo de estudio) */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2B1712] via-[#1C1917] to-[#3A280A] p-6"
        >
          {/* Iluminación de estudio de fondo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 75% 25%, rgba(232, 173, 21, 0.28), transparent 55%), " +
                "radial-gradient(circle at 22% 75%, rgba(217, 43, 43, 0.3), transparent 50%)",
            }}
          />
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <SubjectArtwork />
          </div>
          <span className="pointer-events-none absolute bottom-3 left-3 border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F2EFE9]">
            ANTES // ORIGINAL
          </span>
        </div>

        {/* Divisor vertical arrastrable */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-[2px] bg-[#E8AD15]" />
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#0A0A0A] bg-[#E8AD15] text-[#0A0A0A]">
            <MoveHorizontal size={16} />
          </div>
        </div>
      </div>

      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/80">
        Arrastra el control horizontal (o usa ← / →) para comparar el recorte.
      </p>
    </div>
  );
}
