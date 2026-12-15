import { NextResponse } from 'next/server';

// 1. Forzamos a Vercel a ejecutar esto en tiempo real (evita bugs de caché)
export const dynamic = 'force-dynamic'; 

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    // 2. Verificación estricta: Revisamos si Vercel realmente tiene la llave
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'CRÍTICO: Vercel no está leyendo la API Key. La variable AI_API_KEY está vacía en producción.' }, 
        { status: 500 }
      );
    }

    // 3. Conexión a la API de Groq
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}` 
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [
          { 
            role: 'system', 
            content: `Eres el asistente técnico oficial de Andrish Landau (@AndrishExperience), ingeniero de ciberseguridad, desarrollador web/IA y especialista en postproducción audiovisual.

Proyectos destacados que debes saber explicar y vender con precisión técnica:
1. Agente IA de Video para Instagram (v2.0): Pipeline automatizado code-driven (Guion → Assets → Render automático con código/IA) para producir contenido vertical escalable sin edición manual repetitiva.
2. Operaciones OSINT (Clientes NDA): Auditorías de superficie de ataque, correlación de fuentes abiertas y planes de mitigación accionables bajo estricta confidencialidad.
3. VSL — Delita Wellness: Producción y edición integral de Video Sales Letter enfocado en narrativa, retención por beats y conversión.
4. Desarrollo Web: Sitios y arquitecturas a medida de alto rendimiento como Psikomover y Sarah's Place.

Tienda digital (/store) — Recomiéndala cuando pregunten por guías, recursos, playbooks o herramientas:
- Manual de Campo de Ciberseguridad y Pentesting [v1.0] ($23.99): PDF Editorial + Bóveda Markdown (Obsidian/Notion) con Nmap, TCPDump, Wireshark, Linux/Windows/AD, directorio Red Team/OSINT y plantilla HTB/THM.
- Zero-Subscription Creator & AI Stack [v1.0] ($12.99): Webapp offline (HTML) + CSV para Notion con +50 herramientas gratuitas verificadas de video (After Effects, DaVinci Resolve), audio/SFX, diseño web e APIs LLM gratis.
- Nmap Field Cheat Sheet (Gratis en /store): Referencia compacta de 2 páginas lista para descargar.
- Los pagos se procesan de forma segura vía Cuanto (Tarjeta, Yappy y Clave) directamente desde /store.

Reglas de respuesta y conversión:
- Sé conciso, directo y técnico, sin relleno corporativo ni promesas vacías (máximo 2 o 3 párrafos breves o viñetas claras).
- Cuando detectes intención real de contratar un servicio (ciberseguridad/OSINT, desarrollo web, automatización con IA o postproducción/VSL), invita a agendar una llamada en [Agendar llamada](https://calendar.app.google/c7S6HyPr1TqjiX3w9).` 
          },
          { 
            role: 'user', 
            content: prompt 
          }
        ]
      })
    });

    const data = await response.json();
    
    // 4. Manejo de errores exactos de Groq (Si la llave caducó o hay un problema)
    if (!response.ok || data.error) {
      const errorMessage = data.error?.message || response.statusText;
      return NextResponse.json(
        { error: `[Rechazo de Groq]: ${errorMessage}` }, 
        { status: response.status }
      );
    }

    const iaResponse = data.choices[0].message.content;
    return NextResponse.json({ result: iaResponse });

  } catch (error) {
    console.error("Error en el puente de IA:", error);
    // Devuelve el error exacto a la pantalla del frontend
    return NextResponse.json(
      { error: `[Error de Código]: ${error.message}` }, 
      { status: 500 }
    );
  }
}