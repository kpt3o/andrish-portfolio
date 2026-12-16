import StoreClient from "@/components/store/StoreClient";

export const metadata = {
  title: "Store",
  description:
    "Herramientas de campo, manuales de ciberseguridad, bóvedas Markdown y stacks sin suscripciones de @AndrishExperience. Pago externo seguro vía Cuanto.app.",
  alternates: {
    canonical: "/store",
  },
};

export default function StorePage() {
  return <StoreClient />;
}
