"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useLocale } from "@/components/LocaleProvider";

export function SiteFooter() {
  const { t } = useLocale();

  const SERVICES = [
    t("services.office.title"),
    t("services.stairs.title"),
    t("services.deep.title"),
    t("services.windows.title"),
    t("services.maintenance.title"),
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <Logo dark />
            <p className="mt-3 max-w-[240px] text-[13px] leading-relaxed text-white/60">{t("footer.tagline")}</p>
          </div>

          <div>
            <p className="mb-3 text-[13px] font-bold">{t("footer.services")}</p>
            <ul className="space-y-2 text-[13px] text-white/60">
              {SERVICES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[13px] font-bold">{t("footer.contact")}</p>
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
          © {new Date().getFullYear()} PrimeClean Service. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
