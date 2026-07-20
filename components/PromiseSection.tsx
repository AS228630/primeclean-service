import { Award, Handshake, Leaf, CheckCircle2 } from "lucide-react";

const VALUES = [
  { icon: Award, label: "Qualität" },
  { icon: Handshake, label: "Vertrauen" },
  { icon: Leaf, label: "Nachhaltigkeit" },
];

const PROMISES = [
  "Zuverlässiger Service",
  "Höchste Qualitätsstandards",
  "Erfahrenes und geschultes Team",
  "Nachhaltige Reinigungsmethoden",
  "Kundenzufriedenheit steht an erster Stelle",
];

export function PromiseSection() {
  return (
    <section id="ueber-uns" className="border-b border-border">
      <div className="mx-auto grid max-w-[1200px] gap-0 overflow-hidden rounded-2xl border border-border sm:grid-cols-2 my-16 mx-6 lg:mx-auto">
        <div className="bg-white p-8">
          <div className="grid grid-cols-3 gap-4">
            {VALUES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border text-navy">
                  <Icon size={22} />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-text">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-navy p-8 text-white">
          <p className="text-xs font-bold tracking-[0.14em] text-green-light">UNSER VERSPRECHEN</p>
          <ul className="mt-4 space-y-2.5">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[13.5px] text-white/85">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-light" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
