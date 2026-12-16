export const GUIDES = [
  {
    slug: "comandos-nmap-tryhackme-htb",
    code: "GDE // 01",
    category: "CIBERSEGURIDAD // RECONOCIMIENTO",
    title: "Guía práctica de Nmap para TryHackMe y Hack The Box",
    seoTitle: "Guía práctica de Nmap para TryHackMe y Hack The Box (Comandos reales)",
    seoDescription:
      "Flujo paso a paso con comandos reales de Nmap para enumerar puertos TCP/UDP, detectar versiones, usar scripts NSE y guardar resultados en TryHackMe y Hack The Box.",
    readingTime: "7 min de lectura",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    summary:
      "Aprende un flujo reproducible en dos fases para descubrir puertos abiertos rápido sin perder servicios ocultos, interpretar tiempos T0–T5 y organizar la salida para documentar máquinas.",
    sections: [
      {
        id: "flujo-en-dos-fases",
        heading: "1. Por qué dividir el escaneo en dos fases",
        paragraphs: [
          "Uno de los errores más comunes al iniciar una máquina en TryHackMe (THM) o Hack The Box (HTB) es lanzar desde el primer segundo un escaneo pesado con scripts y detección de versiones sobre los 65,535 puertos. Eso tarda minutos innecesarios y puede saturar el enlace VPN.",
          "En entornos de laboratorio autorizados conviene trabajar en dos pasadas: primero descubrir qué puertos TCP están abiertos a alta velocidad y luego ejecutar inspección profunda (-sC -sV) únicamente sobre los puertos confirmados.",
        ],
        codeBlock: {
          label: "BASH // FASE 1 — BARRIDO RÁPIDO DE PUERTOS",
          code: `# Descubre todos los puertos TCP abiertos y guárdalos en formato grepeable
sudo nmap -p- --open -sS --min-rate 5000 -n -Pn 10.10.10.10 -oG allPorts.gnmap`,
        },
        bullets: [
          "-p-: analiza del puerto 1 al 65535 para no omitir servicios en puertos altos.",
          "--open: muestra únicamente puertos abiertos y limpia el ruido de puertos filtrados/cerrados.",
          "-n -Pn: omite resolución DNS inversa y ping previo (útil cuando ICMP está bloqueado).",
        ],
      },
      {
        id: "enumeracion-profunda-nse",
        heading: "2. Enumeración de servicios, versiones y scripts NSE",
        paragraphs: [
          "Una vez identificados los puertos abiertos (por ejemplo 22, 80 y 8080), lanza la segunda fase enfocada exclusivamente en esos puertos para obtener banners, versiones exactas y resultados de scripts por defecto.",
          "Exportar con -oA genera automáticamente los tres formatos estándar (.nmap, .gnmap y .xml) para consultarlos en tu bóveda Obsidian o importarlos en otras herramientas sin repetir el escaneo.",
        ],
        codeBlock: {
          label: "BASH // FASE 2 — VERSIONES, SCRIPTS Y EXPORTACIÓN",
          code: `# Inspección profunda solo en puertos detectados + salida triple (-oA)
sudo nmap -p 22,80,8080 -sCV -Pn -n 10.10.10.10 -oA nmap/target_initial

# Script específico para enumerar recursos compartidos SMB o títulos HTTP
nmap -p 445 --script smb-enum-shares,smb-os-discovery 10.10.10.10`,
        },
      },
      {
        id: "udp-y-tiempos",
        heading: "3. Escaneo UDP y control de tiempos (T0–T5)",
        paragraphs: [
          "Muchas máquinas esconden vectores críticos en puertos UDP como SNMP (161), TFTP (69) o DNS (53). Como UDP es mucho más lento que TCP, escanea primero los puertos más probables con --top-ports.",
          "Respecto a la plantilla de tiempo: en laboratorios HTB/THM suele bastar -T4. En redes reales o sensibles bajo autorización, -T2 o -T3 evita falsos negativos por pérdida de paquetes.",
        ],
        codeBlock: {
          label: "BASH // UDP TOP PORTS + TIMING",
          code: `# Top 50 puertos UDP más frecuentes con detección de versión
sudo nmap -sU --top-ports 50 --open -T4 -n -Pn 10.10.10.10 -oN nmap/udp_top50.nmap`,
        },
      },
      {
        id: "uso-etico",
        heading: "4. Nota de uso autorizado",
        paragraphs: [
          "Todos los comandos de esta guía deben ejecutarse exclusivamente en laboratorios propios, plataformas de entrenamiento como TryHackMe y Hack The Box, o activos sobre los que cuentes con autorización expresa por escrito.",
        ],
      },
    ],
    ctas: [
      {
        badge: "GRATIS // PDF 2 PÁGINAS",
        title: "Nmap Field Cheat Sheet",
        description:
          "Descarga gratis la referencia compacta de 2 páginas con escaneos TCP/UDP, tiempos T0–T5, formatos de salida y comando combinado.",
        href: "/store/nmap-field-cheat-sheet",
        label: "Ver Cheat Sheet gratis",
        primary: false,
      },
      {
        badge: "FLAGSHIP // $23.99 USD",
        title: "Manual de Campo de Ciberseguridad y Pentesting [v1.0]",
        description:
          "Llévate el manual completo con Nmap, TCPDump, Wireshark, Linux/Windows/AD, directorio OSINT y plantilla Markdown para HTB/THM.",
        href: "/store/manual-ciberseguridad",
        label: "Ver Manual de Campo",
        primary: true,
      },
    ],
  },
  {
    slug: "analizar-pcap-tcpdump-wireshark",
    code: "GDE // 02",
    category: "CIBERSEGURIDAD // ANÁLISIS DE RED",
    title: "Cómo analizar archivos .pcap con TCPDump y Wireshark sin perderte",
    seoTitle: "Cómo analizar archivos .pcap con TCPDump y Wireshark paso a paso",
    seoDescription:
      "Aprende a capturar tráfico con TCPDump y filtrar archivos .pcap en Wireshark para detectar DNS sospechoso, peticiones HTTP, handshakes TCP y fugas en texto claro.",
    readingTime: "8 min de lectura",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    summary:
      "Metodología práctica para pasar de una captura masiva llena de paquetes a respuestas claras en minutos usando TCPDump desde terminal y filtros de visualización en Wireshark.",
    sections: [
      {
        id: "captura-limpia-tcpdump",
        heading: "1. Captura limpia desde terminal con TCPDump",
        paragraphs: [
          "Cuando trabajas por SSH o en una máquina sin entorno gráfico, TCPDump es la forma más rápida de capturar tráfico completo sin truncar payloads (-s 0) y sin perder tiempo resolviendo nombres (-nn).",
        ],
        codeBlock: {
          label: "BASH // CAPTURA Y LECTURA RÁPIDA EN TCPDUMP",
          code: `# Capturar paquetes completos en la interfaz eth0 y guardar en .pcap
sudo tcpdump -i eth0 -nn -s 0 -w captura.pcap

# Leer los primeros 25 paquetes de un .pcap filtrando tráfico hacia/desde un puerto
tcpdump -r captura.pcap -nn -c 25 "port 80 or port 53"`,
        },
        bullets: [
          "-nn: muestra IPs y puertos numéricos para lectura rápida y precisa.",
          "-s 0: captura el paquete completo sin recortar el contenido útil.",
          "-A o -X: imprime el payload en ASCII o hexadecimal directamente en consola.",
        ],
      },
      {
        id: "triage-wireshark",
        heading: "2. Primer triage en Wireshark: jerarquía de protocolos",
        paragraphs: [
          "Antes de leer paquete por paquete al abrir un archivo .pcap en Wireshark, revisa Statistics > Protocol Hierarchy y Statistics > Conversations. En diez segundos sabrás qué protocolos dominan la captura (HTTP, DNS, TLS, SMB, ICMP) y qué direcciones IP intercambian más bytes.",
        ],
      },
      {
        id: "filtros-esenciales-wireshark",
        heading: "3. Filtros de visualización (Display Filters) que más resuelven",
        paragraphs: [
          "No confundas los filtros de captura (sintaxis BPF tipo TCPDump) con los filtros de visualización de Wireshark. Estos últimos permiten aislar exactamente la conversación relevante sin modificar el archivo original.",
        ],
        codeBlock: {
          label: "WIRESHARK // DISPLAY FILTERS CLAVE",
          code: `# Ver solo peticiones HTTP (métodos GET, POST, etc.)
http.request

# Inspeccionar consultas DNS específicas
dns.qry.name

# Detectar inicios de conexión TCP (SYN sin ACK)
tcp.flags.syn == 1 && tcp.flags.ack == 0

# Filtrar credenciales o formularios enviados por POST en texto claro
http.request.method == "POST"`,
        },
      },
      {
        id: "follow-stream",
        heading: "4. Reconstruir sesiones completas con Follow Stream",
        paragraphs: [
          "Cuando encuentres un paquete relevante, haz clic derecho sobre él y selecciona Follow > TCP Stream (o HTTP Stream). Wireshark ensamblará toda la conversación en orden cronológico diferenciando cliente y servidor por color, ideal para revisar cabeceras, archivos transferidos o comandos en texto plano.",
        ],
      },
    ],
    ctas: [
      {
        badge: "MANUAL + BÓVEDA // $23.99 USD",
        title: "Manual de Campo de Ciberseguridad y Pentesting [v1.0]",
        description:
          "Incluye el manual práctico de TCPDump y Wireshark junto con Nmap, Linux/Windows/AD y plantilla Markdown lista para Obsidian y Notion.",
        href: "/store/manual-ciberseguridad",
        label: "Ver ficha del Manual",
        primary: true,
      },
    ],
  },
  {
    slug: "stack-gratuito-creadores-ia",
    code: "GDE // 03",
    category: "IA & CREACIÓN // ZERO-SUBSCRIPTION",
    title: "Cómo reemplazar suscripciones de edición de video, audio e IA con herramientas gratuitas",
    seoTitle: "Cómo reemplazar suscripciones de video, audio e IA con herramientas gratuitas",
    seoDescription:
      "Estrategia práctica para sustituir suscripciones mensuales de edición de video, efectos sonoros, diseño web y modelos LLM con herramientas gratuitas y flujos locales.",
    readingTime: "6 min de lectura",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    summary:
      "Cómo armar un entorno de producción audiovisual, desarrollo web e inteligencia artificial robusto sin acumular cargos mensuales recurrentes.",
    sections: [
      {
        id: "auditoria-suscripciones",
        heading: "1. Auditar dónde se va realmente el presupuesto mensual",
        paragraphs: [
          "Muchos creadores y desarrolladores acumulan entre $60 y $180 al mes en suscripciones de bancos de efectos sonoros, presets de transición, generadores de subtítulos, hosting básico o chats de IA que usan de forma intermitente.",
          "La alternativa no es sacrificar calidad, sino combinar software con licencia perpetua o gratuita (como DaVinci Resolve), automatización por código (FFmpeg / Python) y APIs LLM con capa gratuita real.",
        ],
      },
      {
        id: "video-audio-sin-rentas",
        heading: "2. Video, motion y audio procesados localmente",
        paragraphs: [
          "Para tareas repetitivas como normalizar audio, cortar silencios, convertir relaciones de aspecto o quemar subtítulos, herramientas CLI como FFmpeg superan en velocidad y reproducibilidad a muchos plugins de pago.",
        ],
        codeBlock: {
          label: "BASH // NORMALIZACIÓN Y RECORTE CON FFMPEG",
          code: `# Normalizar audio a -14 LUFS y renderizar H.264 listo para redes verticales
ffmpeg -i input.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v libx264 -crf 18 -preset slow output_vertical.mp4`,
        },
        bullets: [
          "Color y montaje profesional: DaVinci Resolve (versión gratuita) cubre edición multipista, nodos de color y Fairlight.",
          "Efectos de sonido y tipografías: existen repositorios verificados con licencia libre de regalías y fuentes Open Font License (OFL).",
        ],
      },
      {
        id: "llm-gratis-y-locales",
        heading: "3. APIs LLM gratuitas e inferencia local",
        paragraphs: [
          "Para prototipar agentes, redactar guiones técnicos o automatizar flujos no siempre necesitas pagar planes empresariales desde el día uno. Puedes alternar entre inferencia local en tu propia máquina y proveedores con tier gratuito de API rápida (como Groq para pruebas y automatizaciones ligeras).",
        ],
        codeBlock: {
          label: "JS // LLAMADA ESTÁNDAR COMPATIBLE CON OPENAI SDK",
          code: `const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": \`Bearer \${process.env.AI_API_KEY}\`,
  },
  body: JSON.stringify({
    model: "openai/gpt-oss-20b",
    messages: [{ role: "user", content: "Resume este guion en 3 beats." }],
  }),
});`,
        },
      },
    ],
    ctas: [
      {
        badge: "CREATOR KIT // $12.99 USD",
        title: "Zero-Subscription Creator & AI Stack [v1.0]",
        description:
          "Accede al directorio completo con +50 recursos gratuitos verificados en una Webapp HTML offline + CSV listo para importar en Notion.",
        href: "/store/zero-subscription-stack",
        label: "Ver Zero-Subscription Stack",
        primary: true,
      },
    ],
  },
];

export function getAllGuides() {
  return GUIDES;
}

export function getGuideBySlug(slug) {
  return GUIDES.find((guide) => guide.slug === slug) ?? null;
}
