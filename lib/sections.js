// Fuente única de verdad para la navegación, secciones y coreografía de scroll.

export const SECTIONS = [
  {
    id: "inicio",
    index: "00",
    nav: "Inicio",
    accent: "mustard",
    cameraZ: 6,
    instrument: "origin",
  },
  {
    id: "proyectos",
    index: "01",
    nav: "Proyectos",
    accent: "crimson",
    cameraZ: -18,
    instrument: "lattice",
  },
  {
    id: "herramientas-ia",
    index: "02",
    nav: "Asistente IA",
    accent: "vermilion",
    cameraZ: -42,
    instrument: "grid",
  },
  {
    id: "sobre-mi",
    index: "03",
    nav: "Manifiesto",
    accent: "paper",
    cameraZ: -64,
    instrument: "ring",
  },
  {
    id: "contacto",
    index: "04",
    nav: "Contacto",
    accent: "mustard",
    cameraZ: -82,
    instrument: "origin",
  },
];

// Refleja los tokens Cyber-Analog definidos en app/globals.css
export const ACCENT_HEX = {
  mustard: "#E8AD15",
  crimson: "#D92B2B",
  vermilion: "#F04A1A",
  paper: "#EAE2CE",
  flash: "#88E5F2",
  primary: "#E8AD15",
  edit: "#F04A1A",
  dev: "#E8AD15",
};

export function accentOf(id) {
  return SECTIONS.find((s) => s.id === id)?.accent ?? "mustard";
}
