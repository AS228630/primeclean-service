import { ArrowRight, Sparkles, Building2, Home as HomeIcon, Trees } from "lucide-react";
import { Button } from "@/components/Button";

const HIGHLIGHTS = [
  { icon: Sparkles, label: "Zuverlässiger Service" },
  { icon: Building2, label: "Höchste Qualitätsstandards" },
  { icon: HomeIcon, label: "Erfahrenes Team" },
  { icon: Trees, label: "Nachhaltige Methoden" },
];

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
        <p className="text-xs font-bold tracking-[0.14em] text-green-light">GEBÄUDEREINIGUNG FRANKFURT AM MAIN</p>
        <h1 className="mt-4 max-w-2xl font-display text-[2.5rem] font-extrabold leading-[1.1] sm:text-5xl">
          Sauberkeit. Qualität. <span className="text-green-light">Vertrauen.</span>
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70">
          PrimeClean Service ist Ihr zuverlässiger Partner für professionelle Gebäudereinigung —
          von der Büroreinigung bis zur Grundreinigung, termingerecht und gründlich.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/#kontakt">
            Angebot anfordern <ArrowRight size={16} />
          </Button>
          <Button href="/#leistungen" variant="outline-light">
            Unsere Leistungen
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 border-t border-white/10 pt-8 sm:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon size={18} className="shrink-0 text-green-light" />
              <span className="text-[13px] font-medium text-white/80">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
