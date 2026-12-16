import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://andrishexperience.com"),
  title: {
    default: "AndrishExperience [A_] — Ciberseguridad, Sistemas IA & Editorial Tech",
    template: "%s | AndrishExperience [A_]",
  },
  description:
    "Portafolio y tienda digital de AndrishExperience (Andrish Landau, @AndrishExperience). Ciberseguridad, OSINT, automatización con IA, desarrollo web y postproducción audiovisual desde Boquete, Chiriquí, Panamá.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://andrishexperience.com",
    siteName: "AndrishExperience",
    title: "AndrishExperience [A_] — Ciberseguridad, Sistemas IA & Editorial Tech",
    description:
      "Portafolio oficial y herramientas digitales de AndrishExperience (@AndrishExperience). Ciberseguridad, OSINT, automatización con IA y postproducción audiovisual.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AndrishExperience [A_] — Ciberseguridad, Sistemas IA & Editorial Tech",
    description:
      "Ciberseguridad, OSINT, automatización con IA y dirección audiovisual por @AndrishExperience.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-base text-editorial font-sans antialiased selection:bg-mustard selection:text-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
