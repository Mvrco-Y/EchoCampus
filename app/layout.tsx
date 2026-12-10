import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { BRAND } from "@/lib/config";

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
        <header className="nav">
          <Link href="/" className="brand">{BRAND}</Link>
          <nav aria-label="Navigation principale">
            <Link href="/ecoles">Écoles</Link>
            <Link href="/avis">Donner un avis</Link>
            {/* On change le lien pour pointer vers la page de connexion */}
            <Link href="/login" className="nav-cta">Connexion</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="foot">
          <span>{BRAND}, prototype de démonstration</span>
          <span>Données fictives</span>
        </footer>
      </body>
    </html>
  );
}