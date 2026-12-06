export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://codesk.app/sitemap.xml",
    host: "https://codesk.app",
  };
}
