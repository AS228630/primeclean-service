import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { PromiseSection } from "@/components/PromiseSection";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServicesSection />
        <PromiseSection />
        <QuoteRequestForm />
      </main>
      <SiteFooter />
    </>
  );
}
