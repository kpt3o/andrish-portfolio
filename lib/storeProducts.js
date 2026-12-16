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
    slug: "manual-ciberseguridad",
    code: "PRD // 01",
    badge: "FLAGSHIP // v1.0",
    title: "Manual de Campo de Ciberseguridad y Pentesting [v1.0]",
    seoTitle: "Manual de Campo de Ciberseguridad y Pentesting [v1.0] (PDF + Bóveda Markdown)",
    seoDescription:
      "Guía práctica de pentesting con Nmap, TCPDump, Wireshark, Linux, Windows, Active Directory y plantilla Markdown para TryHackMe y Hack The Box.",
    category: "CIBERSEGURIDAD",
    filterKey: "CYBER",
    status: "AVAILABLE",
    price: "$23.99",
    numericPrice: "23.99",
    compareAtPrice: "$68.99",
    checkoutUrl: "https://cuanto.app/andrishexperience/p/77e86e",
    image: "/store/manual-ciberseguridad.jpg",
    imageAlt: "Portada del Manual de Campo de Ciberseguridad y Pentesting v1.0 con bóveda Markdown",
    format: "PDF Editorial + Bóveda Markdown (Obsidian / Notion)",
    summary:
      "Guía de campo con Nmap, manual práctico de TCPDump/Wireshark, Linux/Windows/AD, directorio Red Team/OSINT y plantilla operativa para labs HTB/THM.",
    accent: "#D92B2B",
    variant: "flagship",
    spanClass: "lg:col-span-2",
    ctaLabel: "Comprar ahora",
    relatedGuideSlug: "comandos-nmap-tryhackme-htb",
    includes: [
      "Guía operativa de reconocimiento y escaneo con Nmap",
      "Manual práctico de captura y análisis de tráfico con TCPDump y Wireshark",
      "Comandos esenciales de enumeración y post-explotación en Linux, Windows y Active Directory",
      "Directorio curado de herramientas Red Team, OSINT y superficies de ataque",
      "Plantilla lista en Markdown (Obsidian / Notion) para documentar máquinas HTB y THM",
    ],
    syllabus: [
      {
        module: "MÓDULO 01",
        title: "Reconocimiento activo y escaneo con Nmap",
        detail:
          "Estrategias de descubrimiento TCP/UDP, detección de versiones, scripts NSE esenciales, control de tiempos T0–T5 y exportación estructurada para auditoría.",
      },
      {
        module: "MÓDULO 02",
        title: "Análisis de paquetes con TCPDump y Wireshark",
        detail:
          "Captura filtrada desde CLI, lectura de archivos .pcap, filtros de visualización de red/aplicación y rastreo de sesiones TCP sin ruido.",
      },
      {
        module: "MÓDULO 03",
        title: "Enumeración en Linux, Windows y Active Directory",
        detail:
          "Comandos de verificación rápida de privilegios, servicios, permisos, rutas de escalamiento y mapeo de entorno interno.",
      },
      {
        module: "MÓDULO 04",
        title: "Directorio Red Team / OSINT y Bóveda HTB/THM",
        detail:
          "Recursos curados para fuentes abiertas y plantilla lista en Markdown compatible con Obsidian y Notion para documentar cada máquina o evaluación.",
      },
    ],
    faqs: [
      {
        q: "¿En qué formato recibo el Manual de Campo y cómo se entrega?",
        a: "Recibes el manual en PDF editorial junto con la bóveda de notas y plantillas en Markdown listas para abrir en Obsidian o importar en Notion. Los pagos con tarjeta en Cuanto.app se confirman automáticamente; los pagos por Yappy, ACH o Clave se entregan tras verificación manual.",
      },
      {
        q: "¿Sirve si estoy empezando en TryHackMe o Hack The Box?",
        a: "Sí. Está estructurado precisamente como referencia rápida de escritorio durante laboratorios y prácticas, evitando buscar sintaxis dispersa mientras enumeras puertos, tráfico o sistemas.",
      },
      {
        q: "¿Debo pagar suscripciones o renovaciones después de comprarlo?",
        a: "No. Es un pago único de $23.99 USD con acceso permanente a los archivos descargados bajo licencia de uso personal.",
      },
      {
        q: "¿Cuál es la política de uso de las herramientas descritas?",
        a: "Todo el material está orientado exclusivamente a formación, laboratorios controlados y auditorías de seguridad debidamente autorizadas.",
      },
    ],
  },
  {
    id: "zero-subscription-stack",
    slug: "zero-subscription-stack",
    code: "PRD // 02",
    badge: "CREATOR KIT // v1.0",
    title: "Zero-Subscription Creator & AI Stack [v1.0]",
    seoTitle: "Zero-Subscription Creator & AI Stack [v1.0] — +50 Recursos Gratuitos",
    seoDescription:
      "Webapp HTML offline y base CSV para Notion con +50 herramientas gratuitas verificadas para After Effects, DaVinci Resolve, audio/SFX, diseño web y APIs LLM.",
    category: "IA & CREACIÓN",
    filterKey: "AI_MEDIA",
    status: "AVAILABLE",
    price: "$12.99",
    numericPrice: "12.99",
    compareAtPrice: "$25.99",
    checkoutUrl: "https://cuanto.app/andrishexperience/p/ea1cdc",
    image: "/store/zero-subscription-stack.jpg",
    imageAlt: "Portada del paquete Zero-Subscription Creator and AI Stack v1.0 en formato webapp offline y CSV",
    format: "Webapp Offline (HTML) + CSV para Notion",
    summary:
      "+50 recursos gratuitos verificados para reemplazar suscripciones en After Effects, DaVinci Resolve, audio/SFX, diseño web y APIs LLM gratis.",
    accent: "#0A0A0A",
    variant: "paper",
    spanClass: "lg:col-span-1",
    ctaLabel: "Obtener Stack",
    relatedGuideSlug: "stack-gratuito-creadores-ia",
    includes: [
      "Webapp Offline en un solo HTML navegable sin conexión ni cuentas",
      "Base de datos CSV lista para importar directo en Notion",
      "+50 recursos verificados: plugins/scripts para After Effects y DaVinci Resolve",
      "Bancos de audio/SFX, tipografías, recursos UI/diseño web sin licencias mensuales",
      "Directorio actualizado de APIs LLM gratuitas y herramientas locales de IA",
    ],
    syllabus: [
      {
        module: "BLOQUE 01",
        title: "Webapp HTML Offline navegable",
        detail:
          "Archivo único autocontenido que se abre localmente en cualquier navegador moderno con filtros por categoría y búsqueda instantánea sin depender de internet.",
      },
      {
        module: "BLOQUE 02",
        title: "Edición de video, VFX y audio sin rentas",
        detail:
          "Selección curada de plugins y scripts gratuitos para After Effects y DaVinci Resolve, además de bancos de efectos sonoros (SFX) y música utilizables en proyectos comerciales.",
      },
      {
        module: "BLOQUE 03",
        title: "Diseño web, tipografías y recursos UI",
        detail:
          "Fuentes de licencia abierta, paquetes de íconos, generadores y utilidades de frontend listos para producción sin pagar membresías.",
      },
      {
        module: "BLOQUE 04",
        title: "APIs LLM gratuitas e inferencia local + CSV Notion",
        detail:
          "Directorio de proveedores LLM con capa gratuita y opciones locales, acompañado del archivo CSV estructurado para importar directo a tu workspace de Notion.",
      },
    ],
    faqs: [
      {
        q: "¿Necesito conexión a internet o una app especial para usar el Stack?",
        a: "La versión HTML funciona completamente offline en cualquier navegador (Chrome, Firefox, Edge, Safari) y no requiere cuentas. También incluye el archivo CSV para importarlo a Notion si prefieres gestionarlo allí.",
      },
      {
        q: "¿Las herramientas incluidas tienen costos ocultos?",
        a: "El directorio prioriza herramientas open-source, gratuitas o con tiers gratuitos reales verificados para reducir o eliminar suscripciones mensuales en video, audio, diseño e IA.",
      },
      {
        q: "¿Cómo realizo el pago si estoy en Panamá o en el extranjero?",
        a: "El botón redirige a Cuanto.app, donde puedes pagar con Visa o Mastercard (verificación automática) o con Yappy, ACH y Clave (verificación manual previa a la entrega).",
      },
    ],
  },
  {
    id: "nmap-field-cheat-sheet",
    slug: "nmap-field-cheat-sheet",
    code: "FREE // 03",
    badge: "LEAD MAGNET // GRATIS",
    title: "Nmap Field Cheat Sheet",
    seoTitle: "Nmap Field Cheat Sheet Gratis (PDF de 2 Páginas para Pentesting)",
    seoDescription:
      "Descarga gratuita del Nmap Field Cheat Sheet en PDF: escaneos TCP/UDP, tiempos T0-T5, formatos de salida y comando combinado de reconocimiento.",
    category: "CIBERSEGURIDAD",
    filterKey: "CYBER",
    status: "FREE",
    isFree: true,
    price: "$0 // GRATIS",
    numericPrice: "0",
    compareAtPrice: null,
    downloadUrl: "/downloads/nmap-field-cheat-sheet.pdf",
    image: null,
    imageAlt: "Referencia técnica en PDF de Nmap Field Cheat Sheet por AndrishExperience",
    format: "PDF Compacto (2 Páginas)",
    summary:
      "Referencia compacta de 2 páginas con escaneos TCP/UDP, tiempos T0–T5, formatos de salida y comando combinado listo para copiar.",
    accent: "#F04A1A",
    variant: "ghost",
    spanClass: "lg:col-span-1",
    ctaLabel: "Descargar PDF",
    relatedGuideSlug: "comandos-nmap-tryhackme-htb",
    includes: [
      "Escaneos TCP SYN, Connect, UDP y detección de versiones/servicios",
      "Referencia rápida de tiempos T0–T5 según sigilo o velocidad",
      "Formatos de salida (-oN, -oX, -oG, -oA) para auditoría y parseo",
      "Comando combinado de reconocimiento inicial listo para copiar y pegar",
    ],
    syllabus: [
      {
        module: "PÁGINA 01",
        title: "Tipos de escaneo y selección de puertos",
        detail:
          "Síntesis directa de flags TCP SYN (-sS), TCP Connect (-sT), UDP (-sU), barrido completo (-p-) y detección de servicios/OS (-sV, -sC, -O).",
      },
      {
        module: "PÁGINA 02",
        title: "Tiempos T0–T5, exportación y flujo base",
        detail:
          "Tabla de temporizado según ruido en red, exportación simultánea con -oA y el comando combinado inicial recomendado para laboratorios.",
      },
    ],
    faqs: [
      {
        q: "¿Debo dejar mi correo electrónico para descargarlo?",
        a: "No. La descarga del PDF es directa e inmediata desde andrishexperience.com sin formularios ni suscripciones.",
      },
      {
        q: "¿En qué se diferencia del Manual de Campo completo?",
        a: "El Cheat Sheet es una hoja de referencia rápida de 2 páginas centrada solo en Nmap. El Manual de Campo ($23.99) añade TCPDump, Wireshark, Linux/Windows/AD, directorio OSINT/Red Team y la bóveda Markdown.",
      },
      {
        q: "¿Puedo compartir el PDF en sitios públicos?",
        a: "La descarga otorga licencia de uso personal; si deseas recomendarlo a colegas o estudiantes, comparte el enlace a esta página oficial.",
      },
    ],
  },
  {
    id: "ai-video-local-agent-blueprint",
    slug: "ai-video-local-agent-blueprint",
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

export function getIndexableStoreProducts() {
  return STORE_PRODUCTS.filter((p) => p.status !== "IN_DEV");
}

export function getStoreProductBySlug(slug) {
  return getIndexableStoreProducts().find((p) => p.slug === slug) ?? null;
}
