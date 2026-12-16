"use client";

import { SfxProvider } from "@/components/providers/SfxProvider";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PaperGrain from "@/components/ui/PaperGrain";

export default function PageShell({ children, mainClassName = "" }) {
  return (
    <SfxProvider>
      <div className="relative flex min-h-screen flex-col bg-[#0A0A0A] text-[#F2EFE9]">
        <PaperGrain />
        <Nav />
        <main
          id="contenido-principal"
          className={`relative z-10 flex-1 ${mainClassName}`.trim()}
        >
          {children}
        </main>
        <Footer />
      </div>
    </SfxProvider>
  );
}
