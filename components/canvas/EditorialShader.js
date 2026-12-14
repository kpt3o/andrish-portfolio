"use client";

import { useEffect, useRef, useState } from "react";
import { scrollState } from "@/lib/scrollState";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Shader Cyber-Analog reactivo al scroll y al puntero (scrollshaders.com + scrolltide.co).
// Ondas lentas y orgánicas visibles a través de secciones semitransparentes, sin saturar.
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

    // Desplazamiento orgánico lento + respuesta continua al scroll
    float scrollShift = u_scroll * 4.2;
    float t = u_time * 0.19;

    vec2 q = vec2(
      fbm(uv * 1.25 + vec2(t * 0.28, scrollShift * 0.7)),
      fbm(uv * 1.25 + vec2(5.2 - t * 0.22, 1.3 - scrollShift * 0.45))
    );

    float field = fbm(uv * 1.75 + q * 1.45 + vec2(0.0, scrollShift * 0.35));

    // Bandas topográficas suaves + onda editorial orgánica
    float contour = abs(fract(field * 5.8 + u_scroll * 1.8) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.055 + min(abs(u_velocity) * 0.0025, 0.03), contour);
    float ribbon = smoothstep(0.42, 0.78, field);

    // Luces editoriales lentas que siguen al puntero y al recorrido del scroll
    float distPtr = length(uv - ptr);
    float haloPtr = exp(-distPtr * 2.1) * 0.28;
    float ambientWave = exp(-length(uv - vec2(sin(t * 0.7) * 0.45, cos(t * 0.5) * 0.32)) * 1.55) * 0.24;

    vec3 base = vec3(0.039, 0.039, 0.039);
    vec3 mustard = vec3(0.910, 0.678, 0.082);
    vec3 crimson = vec3(0.851, 0.169, 0.169);
    vec3 vermilion = vec3(0.941, 0.290, 0.102);

    vec3 accent = mix(vermilion, mustard, smoothstep(0.0, 0.35, u_scroll));
    accent = mix(accent, crimson, smoothstep(0.35, 0.72, u_scroll));
    accent = mix(accent, vermilion, smoothstep(0.72, 1.0, u_scroll));

    // Retícula arquitectónica (64px menor + 256px mayor)
    vec2 gridMinor = abs(fract((v_uv * u_resolution) / 64.0) - 0.5);
    float minorLine = 1.0 - smoothstep(0.47, 0.5, max(gridMinor.x, gridMinor.y));
    vec2 gridMajor = abs(fract((v_uv * u_resolution) / 256.0) - 0.5);
    float majorLine = 1.0 - smoothstep(0.485, 0.5, max(gridMajor.x, gridMajor.y));

    vec3 col = base;
    col += accent * ribbon * 0.085;
    col += accent * line * 0.22;
    col += accent * (haloPtr + ambientWave) * 0.58;
    col += vec3(0.949, 0.937, 0.914) * (minorLine * 0.048 + majorLine * 0.06);

    float vignette = 1.0 - smoothstep(0.6, 1.5, length(uv));
    col = mix(base, col, clamp(vignette + 0.42, 0.0, 1.0));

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
      <div className="absolute top-16 left-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/25 sm:block">
        [+ // 00.00]
      </div>
      <div className="absolute top-16 right-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/25 sm:block">
        [GRID: 64PX // CYBER-ANALOG]
      </div>
      <div className="absolute bottom-4 left-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-editorial/25 sm:block">
        [LOC: 8.9824°N 79.5199°W]
      </div>
      <div className="absolute bottom-4 right-4 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion/45 sm:block">
        [SHADER: LIVE]
      </div>
    </div>
  );
}

export default function EditorialShader() {
  const canvasRef = useRef(null);
  // Solo móvil / pointer coarse usa fallback CSS; en escritorio el shader WebGL siempre corre fluido.
  const [useMobileFallback, setUseMobileFallback] = useState(false);

  useEffect(() => {
    function evaluateViewport() {
      const isSmallScreen = window.innerWidth < 768;
      const isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches;
      setUseMobileFallback(Boolean(isSmallScreen || isCoarsePointer));
    }

    evaluateViewport();
    window.addEventListener("resize", evaluateViewport, { passive: true });
    return () => window.removeEventListener("resize", evaluateViewport);
  }, []);

  useEffect(() => {
    if (useMobileFallback) return undefined;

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
      setUseMobileFallback(true);
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setUseMobileFallback(true);
      return undefined;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setUseMobileFallback(true);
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
  }, [useMobileFallback]);

  if (useMobileFallback) {
    // Fallback ligero para móvil / pantallas táctiles
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#0A0A0A]"
          style={{
            backgroundImage: [
              "radial-gradient(circle at 82% 16%, rgba(240, 74, 26, 0.16), transparent 44%)",
              "radial-gradient(circle at 14% 78%, rgba(232, 173, 21, 0.11), transparent 46%)",
              "linear-gradient(to right, rgba(242, 239, 233, 0.045) 1px, transparent 1px)",
              "linear-gradient(to bottom, rgba(242, 239, 233, 0.045) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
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
