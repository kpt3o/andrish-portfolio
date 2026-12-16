import CyberAnalogBg from "@/components/CyberAnalogBg";
import StoreClient from "@/components/store/StoreClient";

export const metadata = {
  title: "Tienda Digital: Manuales de Ciberseguridad y Stacks IA",
  description:
    "Manuales técnicos de ciberseguridad y pentesting, bóvedas Markdown para Obsidian/Notion y stacks gratuitos de creación e IA sin suscripciones.",
  alternates: {
    canonical: "/store",
  },
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://andrishexperience.com/store",
    title: "Tienda Digital: Manuales de Ciberseguridad y Stacks IA | AndrishExperience",
    description:
      "Playbooks de pentesting, bóvedas Markdown y directorios de herramientas gratuitas sin rentas mensuales.",
  },
};

export default function StorePage() {
  return <StoreClient background={<CyberAnalogBg variant="store" />} />;
}
