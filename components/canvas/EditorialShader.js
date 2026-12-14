"use client";

import { useEffect, useRef, useState } from "react";
import { scrollState } from "@/lib/scrollState";
import { prefersReducedMotion } from "@/lib/prefersReducedMotion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Shader Cyber-Analog reactivo al scroll y al puntero (scrollshaders.com + scrolltide.co).
// Provee retícula arquitectónica, curvas topográficas visibles y halos cromáticos contenidos.
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform float u_time;
  uniform float u_scroll;
  uniform float u_velocity;
  uniform vec2 u_resolution;
  uniform vec2 u_pointer;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 uv = (v_uv - 0.5) * aspect;
    vec2 ptr = (u_pointer - 0.5) * aspect;

    float scrollShift = u_scroll * 3.8;
    float t = u_time * 0.16;

    vec2 q = vec2(
      fbm(uv * 1.35 + vec2(0.0, scrollShift) + t * 0.35),
      fbm(uv * 1.35 + vec2(5.2, 1.3 - scrollShift * 0.55) - t * 0.25)
    );

    float field = fbm(uv * 1.95 + q * 1.4 + vec2(0.0, scrollShift * 0.4));

    // Curvas topográficas con presencia editorial
    float contour = abs(fract(field * 6.5 + u_scroll * 2.2) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.042 + min(abs(u_velocity) * 0.0025, 0.03), contour);

    // Halo térmico hacia el puntero y esquina superior derecha en Hero
    float distPtr = length(uv - ptr);
    float haloPtr = exp(-distPtr * 2.4) * 0.22;
    float heroGlow = exp(-length(uv - vec2(0.55, 0.32)) * 1.8) * (1.0 - smoothstep(0.0, 0.35, u_scroll)) * 0.20;

    vec3 base = vec3(0.039, 0.039, 0.039);
    vec3 mustard = vec3(0.910, 0.678, 0.082);
    vec3 crimson = vec3(0.851, 0.169, 0.169);
    vec3 vermilion = vec3(0.941, 0.290, 0.102);

    vec3 accent = mix(vermilion, mustard, smoothstep(0.0, 0.3, u_scroll));
    accent = mix(accent, crimson, smoothstep(0.3, 0.68, u_scroll));
    accent = mix(accent, vermilion, smoothstep(0.68, 0.98, u_scroll));

    float scanline = sin(gl_FragCoord.y * 0.7) * 0.5 + 0.5;
    float scanMask = mix(0.95, 1.05, scanline);

    // Retícula arquitectónica visible (64px menor + 256px mayor)
    vec2 gridMinor = abs(fract((v_uv * u_resolution) / 64.0) - 0.5);
    float minorLine = 1.0 - smoothstep(0.47, 0.5, max(gridMinor.x, gridMinor.y));
    vec2 gridMajor = abs(fract((v_uv * u_resolution) / 256.0) - 0.5);
    float majorLine = 1.0 - smoothstep(0.485, 0.5, max(gridMajor.x, gridMajor.y));

    vec3 col = base;
    col += accent * line * 0.17;
    col += accent * (haloPtr + heroGlow) * 0.55;
    col += vec3(0.949, 0.937, 0.914) * (minorLine * 0.045 + majorLine * 0.055);
    col *= scanMask;

    float vignette = 1.0 - smoothstep(0.55, 1.45, length(uv));
    col = mix(base, col, clamp(vignette + 0.38, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function ArchitecturalCorners() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Marcas técnicas de esquina estilo blueprint / terminal */}
      <div className="absolute top-16 left-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/20 sm:block">
        [+ // 00.00]
      </div>
      <div className="absolute top-16 right-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/20 sm:block">
        [GRID: 64PX // CYBER-ANALOG]
      </div>
      <div className="absolute bottom-4 left-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/20 sm:block">
        [LOC: 8.9824°N 79.5199°W]
      </div>
      <div className="absolute bottom-4 right-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion/40 sm:block">
        [SYS: ACTIVE]
      </div>
    </div>
  );
}

export default function EditorialShader() {
  const canvasRef = useRef(null);
  const [useStaticFallback, setUseStaticFallback] = useState(true);

  useEffect(() => {
    function evaluateEnvironment() {
      const isSmallScreen = window.innerWidth < 768;
      const isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches;
      setUseStaticFallback(Boolean(isSmallScreen || isCoarsePointer || prefersReducedMotion()));
    }

    evaluateEnvironment();
    window.addEventListener("resize", evaluateEnvironment, { passive: true });
    return () => window.removeEventListener("resize", evaluateEnvironment);
  }, []);

  useEffect(() => {
    if (useStaticFallback) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      setUseStaticFallback(true);
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setUseStaticFallback(true);
      return undefined;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setUseStaticFallback(true);
      return undefined;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uVelocity = gl.getUniformLocation(program, "u_velocity");
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uPointer = gl.getUniformLocation(program, "u_pointer");

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let smoothScroll = 0;

    function handleResize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function handlePointerMove(e) {
      pointer.tx = e.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    }

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let raf = 0;
    const startTime = performance.now();

    function render(now) {
      const elapsed = (now - startTime) * 0.001;
      smoothScroll += (scrollState.progress - smoothScroll) * 0.08;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform1f(uVelocity, scrollState.velocity || 0);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uPointer, pointer.x, pointer.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    }

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [useStaticFallback]);

  if (useStaticFallback) {
    // Fallback estático enriquecido para móvil y prefers-reduced-motion:
    // Retícula arquitectónica al 4.5%-7% + halos editoriales Cyber-Analog + marcas de esquina.
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#0A0A0A]"
          style={{
            backgroundImage: [
              "radial-gradient(circle at 82% 16%, rgba(240, 74, 26, 0.16), transparent 44%)",
              "radial-gradient(circle at 14% 78%, rgba(232, 173, 21, 0.11), transparent 46%)",
              "radial-gradient(circle at 52% 48%, rgba(217, 43, 43, 0.08), transparent 52%)",
              "linear-gradient(to right, rgba(242, 239, 233, 0.045) 1px, transparent 1px)",
              "linear-gradient(to bottom, rgba(242, 239, 233, 0.045) 1px, transparent 1px)",
              "linear-gradient(to right, rgba(242, 239, 233, 0.08) 1px, transparent 1px)",
              "linear-gradient(to bottom, rgba(242, 239, 233, 0.08) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize:
              "100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px, 256px 256px, 256px 256px",
          }}
        />
        <ArchitecturalCorners />
      </>
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <ArchitecturalCorners />
    </>
  );
}
