"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./home.css";
import { BRAND } from "@/lib/config";

const fr = (n: number, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Données de démo : à remplacer par getSchools() / getReviews() quand lib/data.ts existera
const schools = [
  { name: "École de Design de Bretagne", n: 45, g: 4.8, s: [["Cours", 4.9], ["Accompagnement", 4.7], ["Ambiance", 4.8], ["Employabilité", 4.8]], ai: "Retours unanimes sur la qualité des cours et le soutien aux projets." },
  { name: "Sup'Rennes Business School", n: 124, g: 4.2, s: [["Cours", 4.5], ["Accompagnement", 3.8], ["Ambiance", 4.0], ["Employabilité", 4.5]], ai: "Excellents cours et employabilité. Vigilance : le suivi en stage." },
  { name: "ISG Tech", n: 89, g: 3.5, s: [["Cours", 3.2], ["Accompagnement", 3.8], ["Ambiance", 4.5], ["Employabilité", 2.5]], ai: "Très bonne ambiance. Inquiétude sur les débouchés et le réseau alumni." },
] as { name: string; n: number; g: number; s: [string, number][]; ai: string }[];

const reviews = [
  ["Les cours sont passionnants et les profs vraiment disponibles. Seul regret : l'aide à la recherche de stage.", "Marie L.", "Sup'Rennes", "Cours 5/5"],
  ["On s'y sent bien, l'ambiance est géniale. Pour trouver un job à la sortie, c'est compliqué sans réseau.", "Sarah K.", "ISG Tech", "Ambiance 5/5"],
  ["Les profs sont des pros passionnés et on est vraiment soutenus sur nos projets.", "Lucas P.", "École de Design", "Accompagnement 5/5"],
  ["Le réseau alumni commence à bien fonctionner : deux contacts pour mon alternance.", "Thomas D.", "Sup'Rennes", "Employabilité 4/5"],
  ["Le rythme alternance/cours est costaud. Mieux vaut le savoir avant de signer.", "Inès B.", "ISG Tech", "Accompagnement 3/5"],
  ["Les intervenants viennent du métier, les cours sont concrets et à jour.", "Camille R.", "École de Design", "Cours 5/5"],
];

const steps = [
  ["Vérifier", "Email étudiant ou code remis sur place.", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5"],
  ["Collecter", "4 critères et un commentaire, en 2 minutes.", "M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"],
  ["Analyser", "L'IA classe les avis et repère les alertes.", "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"],
  ["Publier", "Score certifié pour les candidats, KPI pour l'école.", "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"],
];

const social: [string, string][] = [
  ["LinkedIn", "M5 9v10M5 5.5v.01M10 19V9m0 4c0-2 1.5-4 4-4s3.5 1.5 3.5 4v6"],
  ["Instagram", "M9 4h6a5 5 0 015 5v6a5 5 0 01-5 5H9a5 5 0 01-5-5V9a5 5 0 015-5zM12 8.2a3.8 3.8 0 100 7.6 3.8 3.8 0 000-7.6zM17 7v.01"],
  ["YouTube", "M7 6h10a4 4 0 014 4v4a4 4 0 01-4 4H7a4 4 0 01-4-4v-4a4 4 0 014-4zM10 9.5v5l4.5-2.5-4.5-2.5z"],
  ["X", "M5 5l14 14M19 5L5 19"],
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function useCount(target: number, run: boolean, ms = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0, t0 = 0;
    const step = (t: number) => { if (!t0) t0 = t; const p = Math.min((t - t0) / ms, 1); setV(target * (1 - (1 - p) ** 3)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}

function Stat({ v, d = 0, suf = "", label, run }: { v: number; d?: number; suf?: string; label: string; run: boolean }) {
  const n = useCount(v, run);
  return <div className="hm-stat"><b>{fr(n, d)}{suf}</b><p>{label}</p></div>;
}

function Icon({ d, size = 28 }: { d: string; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

/* Pile de cartes : la carte du dessus part derrière, la suivante monte */
function Deck() {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const go = (d: number) => setI((v) => (v + d + schools.length) % schools.length);
  useEffect(() => { if (pause) return; const t = setInterval(() => go(1), 5000); return () => clearInterval(t); }, [pause]);
  return (
    <div className="hm-deck" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      <div className="hm-stack">
        {schools.map((s, k) => {
          const o = (k - i + schools.length) % schools.length;
          return (
            <article className="hm-card" data-o={o} key={s.name} aria-hidden={o !== 0}>
              <div className="hm-ci">
                <div className="hm-ch"><div><p className="hm-name">{s.name}</p><p className="hm-muted">{s.n} avis vérifiés</p></div><span className="hm-stamp">Certifié</span></div>
                <p className="hm-score"><b>{fr(s.g, 1)}</b> / 5</p>
                <ul className="hm-bars">
                  {s.s.map(([n, v]) => (<li key={n}><span>{n}</span><span className="hm-track"><span style={{ width: o === 0 ? `${(v / 5) * 100}%` : 0 }} /></span><strong>{fr(v, 1)}</strong></li>))}
                </ul>
                <p className="hm-ai">Synthèse IA : {s.ai}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="hm-ctrl">
        <button onClick={() => go(-1)} aria-label="École précédente">←</button>
        <div className="hm-dots">{schools.map((s, k) => <i key={s.name} className={k === i ? "on" : ""} />)}</div>
        <button onClick={() => go(1)} aria-label="École suivante">→</button>
      </div>
    </div>
  );
}

export default function Home() {
  const [statRef, statSeen] = useInView<HTMLDivElement>();
  const [stepRef, stepSeen] = useInView<HTMLOListElement>();
  const rail = useRef<HTMLUListElement>(null);
  const slide = (d: number) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });
  const to = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="hm-page">
      {/* HERO */}
      <section className="hm-hero">
        <div className="hm-copy">
          <p className="hm-pill hm-rise"><i /> Avis 100 % vérifiés</p>
          <h1 className="hm-rise" style={{ ["--d" as string]: ".1s" }}>Trouve l'école où tu vas vraiment réussir.</h1>
          <p className="hm-lead hm-rise" style={{ ["--d" as string]: ".2s" }}>Des scores et des avis d'étudiants vérifiés sur les cours, l'accompagnement, l'ambiance et l'employabilité.</p>
          <form className="hm-search hm-rise" style={{ ["--d" as string]: ".3s" }} action="/ecoles" method="get" role="search">
            <input name="q" placeholder="Nom d'école, ville, formation…" aria-label="Rechercher une école" />
            <button type="submit">Rechercher</button>
          </form>
          <div className="hm-chips hm-rise" style={{ ["--d" as string]: ".4s" }}>
            {["Commerce", "Design", "Informatique", "Ingénieur"].map((t) => <Link key={t} href={`/ecoles?type=${t.toLowerCase()}`}>{t}</Link>)}
          </div>
        </div>

        <div className="hm-visual">
          <svg className="hm-fl f1" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12L2 26l30 14 30-14-30-14z" fill="#f2873f" stroke="#2a1814" strokeWidth="2.5" strokeLinejoin="round" /><path d="M14 34v12c0 4 8 8 18 8s18-4 18-8V34" fill="#fde6d3" stroke="#2a1814" strokeWidth="2.5" /><path d="M58 28v18" stroke="#2a1814" strokeWidth="2.5" strokeLinecap="round" /></svg>
          <svg className="hm-fl f2" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z" fill="#f3e6bd" stroke="#2a1814" strokeWidth="2.5" strokeLinejoin="round" /><path d="M22 32l7 7 13-14" fill="none" stroke="#2a1814" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <svg className="hm-fl f3" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l7.5 16 17.5 2.2-12.9 12 3.4 17.3L32 44.5 16.5 53.5l3.4-17.3L7 24.2 24.5 22 32 6z" fill="#f2873f" stroke="#2a1814" strokeWidth="2.5" strokeLinejoin="round" /></svg>
          <svg className="hm-fl f4" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 10h48a4 4 0 014 4v26a4 4 0 01-4 4H28l-12 10V44H8a4 4 0 01-4-4V14a4 4 0 014-4z" fill="#f6e0d9" stroke="#2a1814" strokeWidth="2.5" strokeLinejoin="round" /><path d="M16 22h32M16 31h20" stroke="#2a1814" strokeWidth="3" strokeLinecap="round" /></svg>
          <Deck />
        </div>

        <button className="hm-more" onClick={() => to("chiffres")}>Découvrir <span aria-hidden="true"><Icon d="M6 9l6 6 6-6" size={20} /></span></button>
      </section>

      {/* CHIFFRES */}
      <section className="hm-stats" id="chiffres">
        <div className="hm-wrap" ref={statRef}>
          <h2>La transparence devient un critère de choix.</h2>
          <div className="hm-stat-row">
            <Stat run={statSeen} v={25.8} d={1} suf=" %" label="des étudiants en France sont dans le privé" />
            <Stat run={statSeen} v={108} label="établissements privés dans la métropole rennaise" />
            <Stat run={statSeen} v={33} suf=" %" label="de ruptures de contrats d'apprentissage" />
          </div>
          <p className="hm-src">Sources : Ministère / SIES, Audiar, DARES. Chiffres de contexte, à actualiser avant publication.</p>
        </div>
      </section>

      {/* AVIS EN CARROUSEL */}
      <section className="hm-section">
        <div className="hm-wrap hm-head">
          <div><h2>Ce que disent les étudiants.</h2><p className="hm-muted">Exemples d'avis fictifs, pour montrer à quoi ressemblera la plateforme.</p></div>
          <div className="hm-arrows">
            <button onClick={() => slide(-1)} aria-label="Avis précédents">←</button>
            <button onClick={() => slide(1)} aria-label="Avis suivants">→</button>
          </div>
        </div>
        <ul className="hm-rail" ref={rail}>
          {reviews.map(([q, who, school, tag], k) => (
            <li className="hm-rv" key={q} style={{ ["--c" as string]: ["var(--accent-soft)", "var(--vanilla)", "var(--rose)"][k % 3] }}>
              <p className="hm-quote">« {q} »</p>
              <div className="hm-who"><span className="hm-av">{who[0]}</span><div><b>{who}</b><small>{school}</small></div><span className="hm-ok">✓ Vérifié</span></div>
              <span className="hm-tag">{tag}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="hm-wrap hm-section">
        <h2>Comment ça marche.</h2>
        <ol className={`hm-steps ${stepSeen ? "in" : ""}`} ref={stepRef}>
          {steps.map(([t, d, p], k) => (
            <li key={t} style={{ ["--i" as string]: k }}><span className="hm-bubble"><Icon d={p} /></span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      {/* DEUX PORTES + TARIFS */}
      <section className="hm-wrap hm-doors">
        <article style={{ background: "var(--accent-soft)" }}>
          <h3>Étudiant ou futur étudiant</h3>
          <p>Compare les écoles ou partage ton expérience. C'est gratuit.</p>
          <div className="hm-btns"><Link href="/ecoles" className="hm-btn dark">Explorer les écoles</Link><Link href="/avis" className="hm-btn line">Donner mon avis</Link></div>
        </article>
        <article style={{ background: "var(--vanilla)" }}>
          <h3>École ou CFA</h3>
          <p>Pilotez vos scores et prouvez la qualité de vos formations.</p>
          <div className="hm-prices"><span>Découverte <b>0 €</b></span><span>Standard <b>2 000 €/an</b></span><span>Pro <b>2 700 €/an</b></span></div>
          <div className="hm-btns"><Link href="/dashboard" className="hm-btn dark">Espace école</Link><Link href="/tarifs" className="hm-btn line">Voir les tarifs</Link></div>
        </article>
      </section>

      {/* FOOTER */}
      <footer className="hm-foot">
        <div className="hm-wrap hm-cols">
          <div>
            <h4>À propos</h4>
            <Link href="/waitlist">Qui sommes-nous ?</Link><Link href="/waitlist">Rejoindre la bêta</Link><Link href="#">Mentions légales</Link><Link href="#">CGU</Link><Link href="#">Politique de confidentialité</Link>
          </div>
          <div>
            <h4>Accès direct</h4>
            <Link href="/ecoles">Explorer les écoles</Link><Link href="/avis">Donner mon avis</Link><Link href="/tarifs">Tarifs</Link>
          </div>
          <div>
            <h4>Établissements</h4>
            <Link href="/dashboard">Accès établissement</Link><Link href="/waitlist#ecoles">Référencer son établissement</Link>
          </div>
          <div>
            <h4>Connect</h4>
            <div className="hm-social">{social.map(([n, p]) => <a key={n} href="#" aria-label={n}><Icon d={p} size={22} /></a>)}</div>
          </div>
        </div>
        <p className="hm-copy2"><b>{BRAND}</b> © 2026 · Prototype de démonstration, avis et données fictifs</p>
      </footer>
    </div>
  );
}