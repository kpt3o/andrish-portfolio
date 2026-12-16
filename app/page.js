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

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://andrishexperience.com/#andrish-landau",
      name: "Andrish Landau",
      alternateName: ["AndrishExperience", "@AndrishExperience"],
      url: "https://andrishexperience.com",
      email: "mailto:contacto@andrishexperience.com",
      jobTitle:
        "Ingeniero de Ciberseguridad, Desarrollador Web/IA y Especialista en Postproducción Audiovisual",
      description:
        "Ingeniero de ciberseguridad, creador de agentes de IA orientados a código y especialista en postproducción audiovisual en Boquete, Chiriquí, Panamá.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Boquete",
        addressRegion: "Chiriquí",
        addressCountry: "PA",
      },
      knowsAbout: [
        "Ciberseguridad",
        "OSINT",
        "Pentesting",
        "Automatización con IA",
        "Desarrollo Web Next.js",
        "Postproducción Audiovisual",
      ],
      sameAs: [
        "https://instagram.com/AndrishExperience",
        "https://github.com/kpt3o",
        "https://www.linkedin.com/in/andrish-landau-93070528b/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://andrishexperience.com/#website",
      name: "AndrishExperience",
      alternateName: "Andrish Experience [A_]",
      url: "https://andrishexperience.com",
      inLanguage: "es",
      publisher: {
        "@id": "https://andrishexperience.com/#andrish-landau",
      },
    },
  ],
};

export default function Home() {
  return (
    <SfxProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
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
