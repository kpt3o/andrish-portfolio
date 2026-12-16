import CanvasBackground from "@/components/canvas/CanvasBackground";
import PaperGrain from "@/components/ui/PaperGrain";
import { SfxProvider } from "@/components/providers/SfxProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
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
        <main id="contenido-principal" className="relative z-10">
          <Hero />
          <ProjectsBento />
          <AiTools />
          <About />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </SfxProvider>
  );
}
