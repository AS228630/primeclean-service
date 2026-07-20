"use client";

import { ArrowRight, Sparkles, Building2, Home as HomeIcon, Trees } from "lucide-react";
import { Button } from "@/components/Button";
import { useLocale } from "@/components/LocaleProvider";

export function Hero() {
  const { t } = useLocale();

  const HIGHLIGHTS = [
    { icon: Sparkles, label: t("hero.highlight1") },
    { icon: Building2, label: t("hero.highlight2") },
    { icon: HomeIcon, label: t("hero.highlight3") },
    { icon: Trees, label: t("hero.highlight4") },
  ];

  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
        <p className="text-xs font-bold tracking-[0.14em] text-green-light">{t("hero.eyebrow")}</p>
        <h1 className="mt-4 max-w-2xl font-display text-[2.5rem] font-extrabold leading-[1.1] sm:text-5xl">
          {t("hero.title1")} <span className="text-green-light">{t("hero.title2")}</span>
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70">{t("hero.desc")}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/#kontakt">
            {t("hero.ctaPrimary")} <ArrowRight size={16} />
          </Button>
          <Button href="/#leistungen" variant="outline-light">
            {t("hero.ctaSecondary")}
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
