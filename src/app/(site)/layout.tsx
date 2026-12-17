import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import DemoBanner from "@/components/site/DemoBanner";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">Saltar al contenido</a>
      <DemoBanner />
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
