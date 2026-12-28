export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://codesk.lk/sitemap.xml",
    host: "https://codesk.lk",
  };
}
