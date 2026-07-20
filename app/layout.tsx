import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";

export const metadata: Metadata = {
  title: "PrimeClean Service — Gebäudereinigung Frankfurt am Main",
  description:
    "Professionelle Gebäudereinigung in Frankfurt am Main: Büroreinigung, Treppenhausreinigung, Grundreinigung, Fensterreinigung und Unterhaltsreinigung. Sauberkeit. Qualität. Vertrauen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-text">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
