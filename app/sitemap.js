const BASE_URL = "https://andrishexperience.com";

export default function sitemap() {
  const lastModified = new Date();
  const routes = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/store", changeFrequency: "weekly", priority: 0.9 },
    { path: "/setup", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacidad", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terminos", changeFrequency: "yearly", priority: 0.4 },
    { path: "/reembolsos", changeFrequency: "yearly", priority: 0.4 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
