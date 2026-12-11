// components/AppShell.tsx
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { BRAND } from "@/lib/config";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // On définit les pages où on ne veut PAS voir le header et le footer
  // (Tu peux en ajouter d'autres plus tard, comme '/login' par exemple)
  const isWaitlistPage = pathname === "/waitlist";

  if (isWaitlistPage) {
    // Si on est sur la waitlist, on affiche JUSTE le contenu de la page
    return <>{children}</>;
  }

  // Sinon, on affiche le header, le contenu, et le footer
  return (
    <>
      <header className="nav">
        <Link href="/" className="brand">{BRAND}</Link>
        <nav aria-label="Navigation principale">
          <Link href="/ecoles">Écoles</Link>
          <Link href="/avis">Donner un avis</Link>
          <Link href="/tarifs">Tarifs</Link>
          <Link href="/login" className="nav-cta">Connexion</Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="foot">
        <span>{BRAND}, prototype de démonstration</span>
        <span>Données fictives</span>
      </footer>
    </>
  );
}