import { Building2, Layers, Sparkle, PanelTop, Repeat } from "lucide-react";

const SERVICES = [
  { icon: Building2, title: "Büroreinigung", desc: "Regelmäßige, gründliche Reinigung Ihrer Büroräume — angepasst an Ihren Rhythmus." },
  { icon: Layers, title: "Treppenhausreinigung", desc: "Saubere, gepflegte Eingangsbereiche und Treppenhäuser für Wohn- und Gewerbeobjekte." },
  { icon: Sparkle, title: "Grundreinigung", desc: "Intensive Tiefenreinigung für Umzüge, Renovierungen oder besondere Anlässe." },
  { icon: PanelTop, title: "Fensterreinigung", desc: "Streifenfreie Fenster und Glasflächen, innen und außen." },
  { icon: Repeat, title: "Unterhaltsreinigung", desc: "Laufende Pflege Ihrer Räumlichkeiten nach individuellem Plan." },
];

export function ServicesSection() {
  return (
    <section id="leistungen" className="border-b border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="text-xs font-bold tracking-[0.14em] text-green">UNSERE LEISTUNGEN</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-text sm:text-3xl">
          Reinigung, auf die Sie sich verlassen können
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-bg-soft p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-green-light">
                <Icon size={18} />
              </div>
              <p className="mt-3.5 text-[14px] font-bold text-text">{title}</p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
