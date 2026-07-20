import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { PromiseSection } from "@/components/PromiseSection";
import { TeamSection } from "@/components/TeamSection";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServicesSection />
        <TeamSection />
        <PromiseSection />
        <QuoteRequestForm />
      </main>
      <SiteFooter />
    </>
  );
}
