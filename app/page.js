import CanvasBackground from "@/components/canvas/CanvasBackground";
import PaperGrain from "@/components/ui/PaperGrain";
import { SfxProvider } from "@/components/providers/SfxProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Nav from "@/components/layout/Nav";
import Hero from "@/components/sections/Hero";
import ProjectsBento from "@/components/sections/ProjectsBento";
import AiTools from "@/components/sections/AiTools";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <SfxProvider>
      <CanvasBackground />
      <PaperGrain />

      <SmoothScroll>
        <Nav />
        <main className="relative z-10">
          <Hero />
          <ProjectsBento />
          <AiTools />
          <About />
          <Contact />
          <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-hairline px-4 py-12 font-mono text-xs uppercase tracking-[0.16em] text-muted sm:px-8">
            <span>© 2026 ANDRISH EXPERIENCE [A_]</span>
            <span>@AndrishExperience // CYBERSECURITY &amp; TECH</span>
          </footer>
        </main>
      </SmoothScroll>
    </SfxProvider>
  );
}
