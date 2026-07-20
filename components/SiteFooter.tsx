import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <Logo dark />
            <p className="mt-3 max-w-[240px] text-[13px] leading-relaxed text-white/60">
              Sauberkeit. Qualität. Vertrauen. Ihr zuverlässiger Partner für Gebäudereinigung in Frankfurt am Main.
            </p>
          </div>

          <div>
            <p className="mb-3 text-[13px] font-bold">Leistungen</p>
            <ul className="space-y-2 text-[13px] text-white/60">
              <li>Büroreinigung</li>
              <li>Treppenhausreinigung</li>
              <li>Grundreinigung</li>
              <li>Fensterreinigung</li>
              <li>Unterhaltsreinigung</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[13px] font-bold">Kontakt</p>
            <ul className="space-y-2 text-[13px] text-white/60">
              <li className="flex items-center gap-2">
                <Phone size={13} /> +49 176 12345678
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} /> info@primeclean-service.de
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={13} /> Frankfurt am Main
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-[11.5px] text-white/40">
          © {new Date().getFullYear()} PrimeClean Service. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
