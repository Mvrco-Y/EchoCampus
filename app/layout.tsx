import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link"; // <-- L'import pour les liens

// La configuration des polices qui manquait
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Challenge Lean Startup",
  description: "Notre prototype de landing page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        
        {/* Le Header global */}
        <header className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="font-bold text-xl">
            Challenge Lean
          </Link>
          <nav className="flex gap-4">
            <Link href="/about" className="hover:underline">À propos</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        
        {/* Le contenu de tes pages s'affichera ici */}
        <main className="flex-grow">
          {children}
        </main>

      </body>
    </html>
  );
}