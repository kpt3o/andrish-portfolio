import LegalDocument from "@/components/legal/LegalDocument";

export const metadata = {
  title: "Política de Reembolsos y Entregas",
  description:
    "Condiciones de entrega digital, verificación de métodos de pago en Cuanto.app y política de no reembolso para descargas digitales de AndrishExperience.",
  alternates: {
    canonical: "/reembolsos",
  },
};

const REFUND_SECTIONS = [
  {
    id: "entrega-digital",
    index: "01",
    heading: "Condiciones de entrega de productos digitales",
    paragraphs: [
      "Todos los productos comercializados en /store son bienes digitales descargables (manuales técnicos en PDF, bóvedas Markdown, webapps HTML offline, archivos CSV y plantillas). No se realizan envíos físicos.",
    ],
    items: [
      {
        label: "Pago con tarjeta (Visa / Mastercard)",
        text: "Una vez confirmado automáticamente el pago en Cuanto.app, se habilita la entrega del enlace o acceso al paquete digital.",
      },
      {
        label: "Pago vía Yappy, ACH o Clave",
        text: "La entrega digital se habilita tras la verificación manual de la transferencia o pago recibido en Cuanto.app.",
      },
      {
        label: "Recursos gratuitos",
        text: "Los materiales marcados como gratis en /store se descargan directamente desde el navegador sin costo ni registro.",
      },
    ],
  },
  {
    id: "no-reembolso",
    index: "02",
    heading: "Política de no reembolso y cláusula anti-abuso",
    paragraphs: [
      "Debido a la naturaleza intangible e irreversible de los archivos digitales descargables, no aplican reembolsos, devoluciones ni cambios una vez entregado el enlace de descarga o concedido el acceso al archivo.",
      "Al completar una compra en Cuanto.app, reconoces y aceptas que estás adquiriendo contenido digital de entrega electrónica cuyo acceso no puede revocarse ni restituirse una vez descargado, evitando así reclamaciones abusivas posteriores a la obtención del material.",
    ],
  },
  {
    id: "excepciones",
    index: "03",
    heading: "Excepciones contempladas",
    paragraphs: [
      "Únicamente se evaluará un reembolso o reposición en los siguientes escenarios debidamente verificados:",
    ],
    items: [
      {
        label: "Cobro duplicado comprobable",
        text: "Cuando por fallo de la pasarela o de procesamiento se haya registrado más de un cargo idéntico por el mismo producto y transacción.",
      },
      {
        label: "Error técnico comprobable de acceso",
        text: "Cuando el archivo o enlace entregado presente un fallo técnico imputable a AndrishExperience que impida acceder al contenido y no pueda corregirse mediante asistencia directa en un plazo razonable.",
      },
    ],
  },
  {
    id: "soporte-servicios",
    index: "04",
    heading: "Canal de soporte y servicios profesionales",
    paragraphs: [
      "Si experimentas algún inconveniente con tu descarga, demora en la validación manual de Yappy/ACH/Clave o un cobro duplicado, escribe directamente a contacto@andrishexperience.com adjuntando el comprobante emitido por Cuanto.app y una breve descripción del problema.",
      "Para servicios profesionales a medida (auditorías OSINT/ciberseguridad, desarrollo web/IA o postproducción audiovisual/VSL), las condiciones de anticipo, hitos de entrega y cancelación se rigen por la propuesta comercial acordada por escrito previo al inicio de los trabajos.",
    ],
  },
];

export default function ReembolsosPage() {
  return (
    <LegalDocument
      code="DOC-03"
      eyebrow="Entregas Digitales & Garantía Técnica"
      title="Política de"
      italicWord="Reembolsos."
      subtitle="Reglas claras de entrega digital en /store, verificación de pagos en Cuanto.app y supuestos excepcionales de reembolso."
      updatedAt="Diciembre 2026"
      currentPath="/reembolsos"
      summaryBox={{
        badge: "RESUMEN OPERATIVO // DESCARGAS DIGITALES",
        text: "Al tratarse de archivos digitales descargables con entrega electrónica tras confirmar el pago, no se realizan reembolsos una vez entregado el enlace de descarga, salvo cobro duplicado o error técnico comprobable reportado a contacto@andrishexperience.com.",
      }}
      sections={REFUND_SECTIONS}
    />
  );
}
