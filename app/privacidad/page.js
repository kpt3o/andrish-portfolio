import LegalDocument from "@/components/legal/LegalDocument";

export const metadata = {
  title: "Política de Privacidad",
  description:
    "Política de Privacidad de AndrishExperience bajo la Ley 81 de Protección de Datos Personales de la República de Panamá.",
  alternates: {
    canonical: "/privacidad",
  },
};

const PRIVACY_SECTIONS = [
  {
    id: "responsable",
    index: "01",
    heading: "Responsable del tratamiento e identidad del sitio",
    paragraphs: [
      "El sitio web https://andrishexperience.com (en adelante, AndrishExperience, @AndrishExperience) es operado por Andrish Landau, con domicilio operativo en Boquete, Chiriquí, República de Panamá.",
      "Para cualquier consulta relacionada con privacidad, datos personales o el ejercicio de tus derechos legales, el canal oficial de contacto es contacto@andrishexperience.com.",
    ],
  },
  {
    id: "datos-recopilados",
    index: "02",
    heading: "Qué datos se recopilan y alcance real del sitio",
    paragraphs: [
      "Este portafolio y catálogo digital está diseñado con arquitectura minimalista sin cuentas de usuario, sin formularios de registro, sin boletines (newsletters) y sin bases de datos propias de visitantes.",
    ],
    items: [
      {
        label: "Terminal IA",
        text: "Únicamente procesa el texto que escribas de forma voluntaria en el campo de consulta para obtener una respuesta informativa sobre servicios, stack o catálogo.",
      },
      {
        label: "Contacto directo y agendamiento",
        text: "Si decides escribir a contacto@andrishexperience.com o agendar una reunión a través del enlace externo de Google Calendar, solo trataremos los datos que tú proporciones para responder tu solicitud o cotización.",
      },
      {
        label: "Descargas gratuitas",
        text: "Los recursos gratuitos disponibles en /store se descargan directamente desde el servidor estático sin solicitar correo electrónico ni formulario previo.",
      },
    ],
  },
  {
    id: "terminal-groq",
    index: "03",
    heading: "Procesamiento de consultas en la Terminal IA (Groq)",
    paragraphs: [
      "Las consultas ingresadas en la Terminal IA (sección Asistente IA) se envían en tiempo real a través de nuestra ruta del servidor hacia la API de Groq únicamente con el propósito de generar la respuesta solicitada.",
      "AndrishExperience NO almacena el historial de tus consultas ni las respuestas generadas en bases de datos propias. Por tu seguridad, no ingreses contraseñas, números de tarjeta, claves privadas ni información confidencial o sensible en la Terminal IA.",
    ],
  },
  {
    id: "pagos-cuanto",
    index: "04",
    heading: "Pagos externos en Cuanto.app (sin datos bancarios en este sitio)",
    paragraphs: [
      "AndrishExperience NO procesa, solicita ni almacena datos de tarjetas de crédito/débito, cuentas bancarias ni información financiera dentro de andrishexperience.com.",
      "Todos los pagos de productos digitales en /store se realizan de forma externa mediante redirección a enlaces de pago de Cuanto.app (compatible con Visa, Mastercard, Yappy, ACH y Clave). El tratamiento de tus datos de pago se rige exclusivamente por los términos y la política de privacidad de Cuanto.app y de los métodos bancarios participantes.",
    ],
  },
  {
    id: "cookies-esenciales",
    index: "05",
    heading: "Ausencia de cookies de rastreo y almacenamiento técnico esencial",
    paragraphs: [
      "Este sitio web NO utiliza cookies de marketing, publicidad comportamental ni analíticas de terceros (no se ejecutan Google Analytics, Meta Pixel, PostHog ni herramientas de rastreo similares).",
      "Únicamente se utiliza almacenamiento técnico esencial en memoria de ejecución durante tu visita (por ejemplo, para controlar el desplazamiento visual y el estado del sonido táctil opcional). Ten en cuenta que, al reproducir embeds bajo demanda (Instagram o Google Drive) o salir hacia plataformas externas (Cuanto.app o Google Calendar), dichos proveedores externos pueden aplicar sus propias cookies bajo sus respectivas políticas.",
      "En particular, la herramienta gratuita /lab/quitar-fondo procesa las imágenes íntegramente en tu navegador y utiliza localStorage exclusivamente para contabilizar los usos técnicos de la interfaz en el propio dispositivo, sin enviar imágenes ni datos a servidores externos.",
    ],
  },
  {
    id: "derechos-arco",
    index: "06",
    heading: "Derechos ARCO bajo la Ley 81 de Panamá",
    paragraphs: [
      "De conformidad con la Ley 81 de 26 de marzo de 2019 sobre Protección de Datos Personales de la República de Panamá y estándares internacionales aplicables, si llegas a compartir datos personales mediante correo electrónico o contratación de servicios, tienes derecho a ejercer en cualquier momento tus derechos ARCO:",
    ],
    items: [
      {
        label: "Acceso",
        text: "Conocer qué datos personales tuyos obran en nuestras comunicaciones o registros de facturación/soporte.",
      },
      {
        label: "Rectificación",
        text: "Solicitar la corrección de datos inexactos, desactualizados o incompletos.",
      },
      {
        label: "Cancelación",
        text: "Pedir la eliminación de tus datos cuando ya no sean necesarios para la finalidad que motivó su recopilación o cumplimiento legal.",
      },
      {
        label: "Oposición y Portabilidad",
        text: "Oponerte al tratamiento de tus datos por motivos legítimos o solicitar copia de los datos facilitados cuando corresponda.",
      },
    ],
  },
  {
    id: "contacto-actualizaciones",
    index: "07",
    heading: "Ejercicio de derechos y vigencia",
    paragraphs: [
      "Para ejercer cualquiera de los derechos anteriores, envía una solicitud a contacto@andrishexperience.com indicando tu nombre, el derecho que deseas ejercer y el contexto de tu comunicación. Responderemos dentro de los plazos establecidos por la normativa panameña vigente.",
      "Esta Política de Privacidad puede actualizarse para reflejar mejoras técnicas o cambios legales; la fecha de última actualización siempre aparecerá visible en la cabecera de este documento.",
    ],
  },
];

export default function PrivacidadPage() {
  return (
    <LegalDocument
      code="DOC-01"
      eyebrow="Privacidad & Protección de Datos"
      title="Política de"
      italicWord="Privacidad."
      subtitle="Transparencia técnica sobre el tratamiento mínimo de datos en AndrishExperience, integración con Groq, pagos externos en Cuanto.app y cumplimiento con la Ley 81 de Panamá."
      updatedAt="Diciembre 2026"
      currentPath="/privacidad"
      summaryBox={{
        badge: "RESUMEN EJECUTIVO // PRIVACIDAD POR DISEÑO",
        text: "AndrishExperience (operado por Andrish Landau desde Boquete, Chiriquí, Panamá) no instala cookies de seguimiento ni recopila datos bancarios. Las consultas en la Terminal IA viajan a Groq sin guardarse en base de datos propia, y todo pago ocurre externamente en Cuanto.app.",
      }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
