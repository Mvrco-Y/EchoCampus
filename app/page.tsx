// app/page.tsx
import Link from "next/link";
import "./landing.css";
import { BRAND } from "@/lib/config";
import SchoolCarousel from "@/components/SchoolCarousel";
import Stats from "@/components/Stats";
import CriteriaCarousel from "@/components/CriteriaCarousel";

const quotes = [
  ["Les cours sont passionnants et les profs disponibles.", "Marie L., Sup'Rennes"],
  ["On s'y sent vraiment bien, l'ambiance est géniale.", "Sarah K., ISG Tech"],
  ["Les profs sont des professionnels passionnés.", "Lucas P., École de Design"],
  ["Le réseau alumni commence à bien fonctionner.", "Thomas D., Sup'Rennes"],
];

const steps = [
  ["Vérifier", "L'étudiant prouve son école : email étudiant ou code remis sur place."],
  ["Collecter", "Il note les 4 critères en ligne ou sur tablette lors d'une session terrain."],
  ["Analyser", "Une IA classe les avis, repère les thèmes et détecte les signaux d'alerte."],
  ["Publier", "Les candidats voient un score certifié, l'école reçoit ses KPI."],
];

const audiences = [
  ["Futurs étudiants", "Comparer des écoles sur des avis vérifiés, pas sur des promesses.", "/ecoles", "Voir les écoles"],
  ["Étudiants actuels", "Être entendu en 2 minutes et rendre son futur diplôme plus crédible.", "/avis", "Donner mon avis"],
  ["Écoles", "Repérer tôt les blocages et prouver le sérieux de leurs formations.", "/dashboard", "Voir le tableau de bord"],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1 className="rise">Choisis ton école sur des avis que personne n'a pu truquer.</h1>
          <p className="lead rise" style={{ "--d": ".15s" } as React.CSSProperties}>
            {BRAND} collecte les retours d'étudiants dont l'identité est vérifiée et les transforme en indicateurs
            clairs, pour les candidats comme pour les écoles.
          </p>
          <div className="actions rise" style={{ "--d": ".3s" } as React.CSSProperties}>
            <Link href="/ecoles" className="btn btn-accent">Explorer les écoles</Link>
            <Link href="/avis" className="btn btn-ghost">Donner mon avis</Link>
          </div>
        </div>
        <SchoolCarousel />
      </section>

      <section className="ticker bleed" aria-label="Extraits d'avis vérifiés">
        <div className="ticker-row">
          {[0, 1].map((k) => (
            <div className="ticker-set" key={k} aria-hidden={k === 1}>
              {quotes.map(([q, a]) => (
                <p key={q + k}><span className="tick">✓</span> « {q} » <em>{a}</em></p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <Stats />

      <section className="section">
        <h2>Aujourd'hui, personne ne peut prouver la qualité d'une école.</h2>
        <div className="two">
          <article>
            <h3>Pour les candidats</h3>
            <p>Toutes les écoles font les mêmes promesses et les avis en ligne ne sont pas certifiés. Résultat : la peur de se tromper de formation.</p>
          </article>
          <article>
            <h3>Pour les écoles</h3>
            <p>Un suivi 100 % humain coûte trop cher et les forums ne reflètent pas la réalité. Les écoles sérieuses n'ont ni données fiables, ni preuve à montrer.</p>
          </article>
        </div>
      </section>

      <section className="section"><CriteriaCarousel /></section>

      <section className="section">
        <h2>Comment ça marche</h2>
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}><span className="step-n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Un bénéfice pour chacun</h2>
        <div className="aud">
          {audiences.map(([w, d, h, c]) => (
            <article key={w}><h3>{w}</h3><p>{d}</p><Link href={h}>{c}</Link></article>
          ))}
        </div>
      </section>

      {/* --- NOUVEAU : APERÇU DES TARIFS --- */}
      <section className="section">
        <h2>Prêt à passer au niveau supérieur ?</h2>
        <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '3rem' }}>
          Des offres simples pour les écoles qui veulent prouver leur qualité.
        </p>
        <div className="home-pricing-cards">
          <div className="home-price-card">
            <h3>Découverte</h3>
            <p className="price">0€</p>
          </div>
          <div className="home-price-card">
            <h3>Standard</h3>
            <p className="price">2 000€<span>/an</span></p>
          </div>
          <div className="home-price-card highlight">
            <h3>Pro</h3>
            <p className="price">2 700€<span>/an</span></p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/tarifs" className="btn btn-accent">
            Voir le détail des offres
          </Link>
        </div>
      </section>
      {/* --- FIN DE L'APERÇU --- */}

      <section className="final bleed">
        <h2>Un diplôme plus crédible profite à tous les diplômés.</h2>
        <Link href="/ecoles" className="btn btn-accent">Explorer les écoles</Link>
      </section>
    </>
  );
}