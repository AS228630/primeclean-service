"use client";

import { useState, useRef, useEffect } from "react";
import { Globe } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/dictionaries";

const OPTIONS: Locale[] = ["de", "en", "fa"];

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-ring ${
          dark ? "border-white/25 text-white hover:bg-white/10" : "border-border text-text-muted hover:text-navy"
        }`}
      >
        <Globe size={14} />
        {LOCALE_LABELS[locale]}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-1.5 w-28 overflow-hidden rounded-lg border border-border bg-white shadow-lg">
          {OPTIONS.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLocale(l);
                setOpen(false);
              }}
              className={`block w-full px-3 py-2 text-left text-xs font-medium hover:bg-bg-soft ${
                l === locale ? "text-green" : "text-text"
              }`}
            >
              {LOCALE_LABELS[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
