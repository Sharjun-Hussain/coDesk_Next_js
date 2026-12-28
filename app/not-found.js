import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <div className="page is-only-hero" style={{ "--c": "#6a2ff0" }}>
      <PageHero
        title="This aisle is empty."
        crumb="Page not found"
        intro="The page you want has moved, sold out, or never existed."
        scene="aisle"
        actions={[
          { label: "Back to CoDesk", href: "/" },
          { label: "Get help", href: "/help" },
        ]}
      />
    </div>
  );
}
