"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "bueroreinigung", label: "Büroreinigung" },
  { value: "treppenhausreinigung", label: "Treppenhausreinigung" },
  { value: "grundreinigung", label: "Grundreinigung" },
  { value: "fensterreinigung", label: "Fensterreinigung" },
  { value: "unterhaltsreinigung", label: "Unterhaltsreinigung" },
  { value: "sonstiges", label: "Sonstiges" },
];

export function QuoteRequestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          service: data.get("service"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Fehler");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Etwas ist schiefgelaufen.");
    }
  }

  return (
    <section id="kontakt" className="bg-bg-soft">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-green">KONTAKT</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-text sm:text-3xl">Angebot anfordern</h2>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-text-muted">
            Füllen Sie das Formular aus — wir melden uns innerhalb von 24 Stunden mit einem
            unverbindlichen Angebot.
          </p>

          <div className="mt-8 space-y-3 text-[13.5px] text-text-muted">
            <p className="flex items-center gap-2.5">
              <Phone size={15} className="text-green" /> +49 176 12345678
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={15} className="text-green" /> info@primeclean-service.de
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin size={15} className="text-green" /> Frankfurt am Main
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6">
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
              <CheckCircle2 size={32} className="text-green" />
              <p className="text-[14px] font-bold text-text">Anfrage gesendet!</p>
              <p className="max-w-xs text-[12.5px] text-text-muted">
                Vielen Dank. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Ihr Name" name="name" required placeholder="Max Mustermann" />
                <Field label="E-Mail" name="email" type="email" required placeholder="max@firma.de" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Telefon (optional)" name="phone" placeholder="+49 ..." />
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-text">Leistung</label>
                  <select name="service" required defaultValue="" className="input">
                    <option value="" disabled>
                      Bitte wählen
                    </option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[12.5px] font-semibold text-text">Nachricht (optional)</label>
                <textarea name="message" rows={3} className="input resize-none" placeholder="Details zu Ihrem Objekt, gewünschter Zeitraum, etc." />
              </div>

              {status === "error" && <p className="text-[12.5px] text-red-600">{errorMsg}</p>}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-light disabled:opacity-60"
              >
                {status === "loading" ? "Wird gesendet…" : "Angebot anfordern"} <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[12.5px] font-semibold text-text">{label}</label>
      <input type={type} name={name} required={required} placeholder={placeholder} className="input" />
    </div>
  );
}
