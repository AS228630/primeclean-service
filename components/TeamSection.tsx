"use client";

import Image from "next/image";
import { useLocale } from "@/components/LocaleProvider";

export function TeamSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border bg-bg-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-16 text-center">
        <p className="text-xs font-bold tracking-[0.14em] text-green">{t("team.eyebrow")}</p>
        <h2 className="mx-auto mt-2 max-w-lg font-display text-2xl font-extrabold text-text sm:text-3xl">
          {t("team.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-text-muted">{t("team.desc")}</p>

        <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-border shadow-sm">
          <Image
            src="/images/team-uniform.jpg"
            alt="PrimeClean Service Berufskleidung — Poloshirts und Cap"
            width={1080}
            height={637}
            className="h-auto w-full"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}
