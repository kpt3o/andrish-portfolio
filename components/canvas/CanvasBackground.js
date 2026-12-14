"use client";

import dynamic from "next/dynamic";

const EditorialShader = dynamic(() => import("./EditorialShader"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#0A0A0A]"
    />
  ),
});

export default function CanvasBackground() {
  return <EditorialShader />;
}
