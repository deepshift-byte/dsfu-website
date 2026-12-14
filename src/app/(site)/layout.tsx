import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Enhance from "@/components/site/Enhance";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Enhance />
    </>
  );
}
