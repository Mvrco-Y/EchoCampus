// app/layout.tsx
import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/config";
import AppShell from "@/components/AppShell"; // On importe notre nouvelle coquille

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${BRAND} · Avis étudiants vérifiés`,
  description: "Des avis d'étudiants vérifiés pour choisir son école, et des KPI pour aider les écoles à progresser.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* AppShell s'occupe de tout : header, main, footer, ou juste le contenu */}
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}