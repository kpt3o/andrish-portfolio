export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://andrishexperience.com/sitemap.xml",
    host: "https://andrishexperience.com",
  };
}
