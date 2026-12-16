export const STORE_FILTERS = [
  { id: "ALL", label: "TODOS" },
  { id: "CYBER", label: "CIBERSEGURIDAD" },
  { id: "AI_MEDIA", label: "IA & CREACIÓN" },
  { id: "FREE", label: "GRATIS" },
];

export const CUANTO_PAYMENT_NOTE =
  "Pagos externos vía Cuanto.app · Visa, Mastercard, Yappy, ACH y Clave";

export const STORE_PRODUCTS = [
  {
    id: "manual-ciberseguridad",
    code: "PRD // 01",
    badge: "FLAGSHIP // v1.0",
    title: "Manual de Campo de Ciberseguridad y Pentesting [v1.0]",
    category: "CIBERSEGURIDAD",
    filterKey: "CYBER",
    status: "AVAILABLE",
    price: "$23.99",
    compareAtPrice: "$68.99",
    checkoutUrl: "https://cuanto.app/andrishexperience/p/77e86e",
    image: "/store/manual-ciberseguridad.jpg",
    imageAlt: "Portada Manual de Campo de Ciberseguridad y Pentesting v1.0",
    format: "PDF Editorial + Bóveda Markdown (Obsidian / Notion)",
    summary:
      "Guía de campo con Nmap, manual práctico de TCPDump/Wireshark, Linux/Windows/AD, directorio Red Team/OSINT y plantilla operativa para labs HTB/THM.",
    accent: "#D92B2B",
    variant: "flagship",
    spanClass: "lg:col-span-2",
    ctaLabel: "Comprar ahora",
    includes: [
      "Guía operativa de reconocimiento y escaneo con Nmap",
      "Manual práctico de captura y análisis de tráfico con TCPDump y Wireshark",
      "Comandos esenciales de enumeración y post-explotación en Linux, Windows y Active Directory",
      "Directorio curado de herramientas Red Team, OSINT y superficies de ataque",
      "Plantilla lista en Markdown (Obsidian / Notion) para documentar máquinas HTB y THM",
    ],
  },
  {
    id: "zero-subscription-stack",
    code: "PRD // 02",
    badge: "CREATOR KIT // v1.0",
    title: "Zero-Subscription Creator & AI Stack [v1.0]",
    category: "IA & CREACIÓN",
    filterKey: "AI_MEDIA",
    status: "AVAILABLE",
    price: "$12.99",
    compareAtPrice: "$25.99",
    checkoutUrl: "https://cuanto.app/andrishexperience/p/ea1cdc",
    image: "/store/zero-subscription-stack.jpg",
    imageAlt: "Portada Zero-Subscription Creator & AI Stack v1.0",
    format: "Webapp Offline (HTML) + CSV para Notion",
    summary:
      "+50 recursos gratuitos verificados para reemplazar suscripciones en After Effects, DaVinci Resolve, audio/SFX, diseño web y APIs LLM gratis.",
    accent: "#0A0A0A",
    variant: "paper",
    spanClass: "lg:col-span-1",
    ctaLabel: "Obtener Stack",
    includes: [
      "Webapp Offline en un solo HTML navegable sin conexión ni cuentas",
      "Base de datos CSV lista para importar directo en Notion",
      "+50 recursos verificados: plugins/scripts para After Effects y DaVinci Resolve",
      "Bancos de audio/SFX, tipografías, recursos UI/diseño web sin licencias mensuales",
      "Directorio actualizado de APIs LLM gratuitas y herramientas locales de IA",
    ],
  },
  {
    id: "nmap-field-cheat-sheet",
    code: "FREE // 03",
    badge: "LEAD MAGNET // GRATIS",
    title: "Nmap Field Cheat Sheet",
    category: "CIBERSEGURIDAD",
    filterKey: "CYBER",
    status: "FREE",
    isFree: true,
    price: "$0 // GRATIS",
    compareAtPrice: null,
    downloadUrl: "/downloads/nmap-field-cheat-sheet.pdf",
    image: null,
    format: "PDF Compacto (2 Páginas)",
    summary:
      "Referencia compacta de 2 páginas con escaneos TCP/UDP, tiempos T0–T5, formatos de salida y comando combinado listo para copiar.",
    accent: "#F04A1A",
    variant: "ghost",
    spanClass: "lg:col-span-1",
    ctaLabel: "Descargar PDF",
    includes: [
      "Escaneos TCP SYN, Connect, UDP y detección de versiones/servicios",
      "Referencia rápida de tiempos T0–T5 según sigilo o velocidad",
      "Formatos de salida (-oN, -oX, -oG, -oA) para auditoría y parseo",
      "Comando combinado de reconocimiento inicial listo para copiar y pegar",
    ],
  },
  {
    id: "ai-video-local-agent-blueprint",
    code: "R&D // 04",
    badge: "ROADMAP // EN DESARROLLO",
    title: "AI Video & Local Agent Blueprint",
    category: "IA & CREACIÓN",
    filterKey: "AI_MEDIA",
    status: "IN_DEV",
    price: "TBD",
    compareAtPrice: null,
    image: null,
    format: "Arquitectura & Playbook Técnico",
    summary:
      "Arquitectura paso a paso para correr agentes locales en Telegram y automatizar pipelines de video con IA.",
    accent: "#8C8984",
    variant: "roadmap",
    spanClass: "lg:col-span-2",
    ctaLabel: "En desarrollo",
    includes: [
      "Arquitectura para ejecutar agentes locales controlados desde Telegram",
      "Pipeline automatizado de guionización, sincronización de assets y render por código",
      "Flujos híbridos entre modelos locales y APIs gratuitas de inferencia",
    ],
  },
];

export function filterStoreProducts(filterId) {
  if (filterId === "ALL") return STORE_PRODUCTS;
  if (filterId === "FREE") return STORE_PRODUCTS.filter((p) => p.status === "FREE");
  return STORE_PRODUCTS.filter((p) => p.filterKey === filterId);
}
