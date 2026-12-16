import { getIndexableStoreProducts } from "@/lib/storeProducts";
import { getAllGuides } from "@/lib/guides";

const BASE_URL = "https://andrishexperience.com";

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/store", changeFrequency: "weekly", priority: 0.9 },
    { path: "/lab/quitar-fondo", changeFrequency: "monthly", priority: 0.85 },
    { path: "/guias", changeFrequency: "weekly", priority: 0.9 },
    { path: "/setup", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacidad", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terminos", changeFrequency: "yearly", priority: 0.4 },
    { path: "/reembolsos", changeFrequency: "yearly", priority: 0.4 },
  ].map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productRoutes = getIndexableStoreProducts().map((product) => ({
    url: `${BASE_URL}/store/${product.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideRoutes = getAllGuides().map((guide) => ({
    url: `${BASE_URL}/guias/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes, ...guideRoutes];
}
