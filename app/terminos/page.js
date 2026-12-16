import LegalDocument from "@/components/legal/LegalDocument";

export const metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y Condiciones de uso del portafolio, productos digitales, servicios profesionales y pasarela Cuanto.app en AndrishExperience.",
  alternates: {
    canonical: "/terminos",
  },
};

const TERMS_SECTIONS = [
  {
    id: "objeto",
    index: "01",
    heading: "Aceptación y objeto del sitio",
    paragraphs: [
      "El acceso y navegación en https://andrishexperience.com y su catálogo digital en /store implican la aceptación de estos Términos y Condiciones. El sitio es operado por AndrishExperience (Andrish Landau) desde Boquete, Chiriquí, República de Panamá.",
      "Aquí se presentan proyectos profesionales, un asistente de consulta técnica basado en IA, productos digitales descargables (manuales técnicos en PDF, bóvedas Markdown, webapps offline y recursos de IA/creación) y servicios profesionales de ciberseguridad, desarrollo web/IA y postproducción audiovisual.",
    ],
  },
  {
    id: "propiedad-intelectual",
    index: "02",
    heading: "Propiedad intelectual y licencia de productos digitales",
    paragraphs: [
      "Todos los contenidos del portafolio, marca [A_] / AndrishExperience, textos, código fuente visible y productos digitales ofrecidos en /store son propiedad intelectual de Andrish Landau o se distribuyen con las licencias correspondientes.",
    ],
    items: [
      {
        label: "Licencia otorgada",
        text: "Al adquirir o descargar un producto digital en /store obtienes una licencia de uso personal, individual, no exclusiva e intransferible.",
      },
      {
        label: "Usos prohibidos",
        text: "Queda estrictamente prohibida la reventa, sublicenciamiento, redistribución pública o privada, carga en repositorios abiertos, compartición masiva o comercialización derivada de los archivos sin autorización previa por escrito.",
      },
    ],
  },
  {
    id: "uso-etico-ciberseguridad",
    index: "03",
    heading: "Cláusula de uso ético y autorizado (Ciberseguridad y Pentesting)",
    paragraphs: [
      "Los manuales, hojas de referencia (cheat sheets), comandos (como Nmap, TCPDump o Wireshark), metodologías OSINT y plantillas técnicas disponibles en este sitio se publican exclusivamente con fines educativos, defensivos, de aprendizaje en laboratorios controlados (como Hack The Box o TryHackMe) y de auditoría profesional con autorización expresa.",
      "El usuario asume total responsabilidad por cumplir las leyes aplicables en su jurisdicción y por contar con permiso escrito verificable antes de ejecutar pruebas sobre cualquier red, sistema o activo digital. AndrishExperience no se responsabiliza por el uso indebido o ilícito del material técnico.",
    ],
  },
  {
    id: "compras-cuanto",
    index: "04",
    heading: "Proceso de compra y verificación de pagos en Cuanto.app",
    paragraphs: [
      "Las compras de productos de pago en /store se gestionan íntegramente mediante enlaces externos hacia Cuanto.app (Visa, Mastercard, Yappy, ACH y Clave). Los precios se muestran en dólares estadounidenses (USD) y corresponden a un pago único sin suscripciones.",
    ],
    items: [
      {
        label: "Pagos con tarjeta (Visa / Mastercard)",
        text: "Se verifican y confirman de manera automática a través de Cuanto.app, habilitando la entrega digital tras completar el flujo.",
      },
      {
        label: "Pagos vía Yappy, ACH o Clave",
        text: "Pueden requerir verificación manual previa de acreditación antes de liberar o enviar el enlace de descarga del producto digital.",
      },
      {
        label: "Servicios profesionales",
        text: "La contratación de servicios de ciberseguridad, desarrollo web/IA o postproducción audiovisual requiere evaluación previa, propuesta de alcance y acuerdo directo vía contacto@andrishexperience.com o reunión agendada.",
      },
    ],
  },
  {
    id: "terminal-disponibilidad",
    index: "05",
    heading: "Uso aceptable de la Terminal IA y disponibilidad",
    paragraphs: [
      "Las respuestas emitidas por el Asistente IA en la Terminal tienen carácter orientativo sobre servicios y productos y no constituyen asesoría legal vinculante ni contrato automático.",
      "Se prohíbe intentar vulnerar, automatizar abusivamente o enviar contenido ilícito o datos sensibles a través de /api/chat. AndrishExperience puede actualizar precios, retirar productos o realizar mantenimientos sin previo aviso.",
    ],
  },
  {
    id: "marcas-terceros",
    index: "06",
    heading: "Descargo de marcas registradas de terceros",
    paragraphs: [
      "Todas las marcas comerciales, logotipos, nombres de software, plataformas y servicios mencionados en el portafolio, la tienda o el ecosistema /setup (incluyendo sin limitación Nmap, Wireshark, TCPDump, Linux, Windows, Active Directory, Hack The Box, TryHackMe, Obsidian, Notion, Premiere Pro, After Effects, DaVinci Resolve, CapCut, Sony Vegas, Instagram, Telegram, Groq, Cuanto.app, Google Drive, Google Calendar, Next.js, Python y FFmpeg) son propiedad exclusiva de sus respectivos titulares.",
      "Su mención es meramente descriptiva para referenciar compatibilidad, herramientas educativas o experiencia técnica, y no implica afiliación, patrocinio, asociación ni respaldo oficial hacia o desde dichas marcas.",
    ],
  },
  {
    id: "jurisdiccion",
    index: "07",
    heading: "Ley aplicable y contacto",
    paragraphs: [
      "Estos Términos y Condiciones se rigen e interpretan conforme a las leyes de la República de Panamá. Para consultas contractuales, soporte o notificaciones legales, escribe a contacto@andrishexperience.com.",
    ],
  },
];

export default function TerminosPage() {
  return (
    <LegalDocument
      code="DOC-02"
      eyebrow="Condiciones de Uso & Licenciamiento"
      title="Términos y"
      italicWord="Condiciones."
      subtitle="Reglas de uso del portafolio, licencia personal de productos digitales, verificación de pagos en Cuanto.app, uso ético de ciberseguridad y descargo de marcas de terceros."
      updatedAt="Diciembre 2026"
      currentPath="/terminos"
      summaryBox={{
        badge: "RESUMEN OPERATIVO // LICENCIA & PAGOS",
        text: "Los productos de /store otorgan licencia de uso personal (prohibida su reventa o redistribución). Los pagos con tarjeta en Cuanto.app se validan automáticamente; los pagos por Yappy, ACH o Clave pueden requerir verificación manual previa a la entrega.",
      }}
      sections={TERMS_SECTIONS}
    />
  );
}
