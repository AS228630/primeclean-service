"use client";

import { Building2, Layers, Sparkle, PanelTop, Repeat } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";

export function ServicesSection() {
  const { t } = useLocale();

  const SERVICES = [
    { icon: Building2, title: t("services.office.title"), desc: t("services.office.desc") },
    { icon: Layers, title: t("services.stairs.title"), desc: t("services.stairs.desc") },
    { icon: Sparkle, title: t("services.deep.title"), desc: t("services.deep.desc") },
    { icon: PanelTop, title: t("services.windows.title"), desc: t("services.windows.desc") },
    { icon: Repeat, title: t("services.maintenance.title"), desc: t("services.maintenance.desc") },
  ];

  return (
    <section id="leistungen" className="border-b border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="text-xs font-bold tracking-[0.14em] text-green">{t("services.eyebrow")}</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-text sm:text-3xl">{t("services.title")}</h2>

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
