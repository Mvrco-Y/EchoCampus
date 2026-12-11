"use client";
import { useEffect, useState } from "react";
import "./waitlist.css";
import { BRAND } from "@/lib/config";

type Side = "student" | "school";

const C = {
  student: {
    pill: "Bêta privée · Étudiants et futurs étudiants",
    h1: "Choisis ton école sur des faits, pas sur des promesses.",
    lead: `${BRAND} rassemble les avis d'étudiants dont le statut est vérifié et les résume sur 4 critères : cours, accompagnement, ambiance et employabilité. Pour comparer les écoles sans se fier aux forums ni aux plaquettes.`,
    ph: "Ton adresse email", cta: "Je rejoins la bêta", profil: "etudiant",
    trioTitle: "Pourquoi tu peux y croire.",
    trio: [
      ["Avis 100 % contrôlés", "Chaque contributeur justifie son statut d'étudiant ou d'ancien de l'école. Pas de faux avis."],
      ["Indépendance garantie", "Les écoles financent l'outil d'analyse, jamais leur note. Aucun avis vérifié ne peut être acheté ni supprimé."],
      ["Mesure en continu", "Des statistiques mises à jour toute l'année, pas un sondage marketing annuel."],
    ],
    stepsTitle: "Comment ça marche, côté étudiant",
    steps: [["Cherche", "Trouve ton école ou ta formation avec la recherche et les filtres."], ["Lis", "Consulte des avis vérifiés et les scores sur les 4 critères."], ["Compare", "Mets deux écoles côte à côte pour trancher."], ["Partage", "Une fois étudiant, donne ton avis en 2 minutes : il compte."]],
    final: "Sois parmi les premiers à choisir en confiance.",
  },
  school: {
    pill: "Bêta privée · Écoles et CFA",
    h1: "Repérez les blocages avant qu'ils ne coûtent un étudiant.",
    lead: `${BRAND} transforme les retours vérifiés de vos étudiants en indicateurs clairs, et vous donne une fiche publique certifiée pour prouver le sérieux de vos formations. Sans multiplier les enquêtes à la main.`,
    ph: "Votre email professionnel", cta: "Rejoindre la bêta", profil: "ecole",
    trioTitle: "Ce que vous gagnez.",
    trio: [
      ["Détecter tôt", "L'IA classe les avis, repère les thèmes récurrents et alerte sur les signaux de mal-être."],
      ["Prouver", "Une fiche publique certifiée, alimentée par des avis vérifiés que vous ne pouvez ni acheter ni retoucher."],
      ["Piloter sans coût", "Vos KPI se mettent à jour en continu, sans suivi individuel à la main."],
    ],
    stepsTitle: "Comment ça marche, côté école",
    steps: [["Invitez", "Vos étudiants s'inscrivent avec leur email d'école ou un code remis sur place."], ["Collectez", "Avis en ligne chaque semestre, ou session de collecte sur votre campus."], ["Analysez", "L'IA résume, classe les thèmes et signale ce qui coince."], ["Pilotez", "Suivez vos scores et leur évolution, et montrez-les aux candidats."]],
    final: "Prouvez la valeur de vos diplômes.",
  },
};

const schools = [
  { name: "Sup'Rennes Business School", n: 124, g: 4.2, s: [["Cours", 4.5], ["Accompagnement", 3.8], ["Ambiance", 4.0], ["Employabilité", 4.5]], ai: "Excellents cours et employabilité. Point de vigilance : le suivi pendant les stages." },
  { name: "ISG Tech", n: 89, g: 3.5, s: [["Cours", 3.2], ["Accompagnement", 3.8], ["Ambiance", 4.5], ["Employabilité", 2.5]], ai: "Très bonne ambiance. Les étudiants s'inquiètent des débouchés et du réseau alumni." },
  { name: "École de Design de Bretagne", n: 45, g: 4.8, s: [["Cours", 4.9], ["Accompagnement", 4.7], ["Ambiance", 4.8], ["Employabilité", 4.8]], ai: "Retours unanimes sur la qualité des cours et le soutien aux projets. Aucune alerte." },
] as { name: string; n: number; g: number; s: [string, number][]; ai: string }[];

const alerts = ["Accompagnement : −0,3 point au semestre 2", "Thème récurrent : « manque de suivi en stage »", "3 avis signalent un mal-être : à traiter en priorité"];

const wall = [
  [["Les cours sont passionnants et les profs vraiment disponibles. Seul regret : l'aide à la recherche de stage.", "Marie L., Sup'Rennes", "Cours 5/5"], ["On s'y sent bien, l'ambiance est géniale. Pour trouver un job à la sortie, c'est compliqué sans réseau.", "Sarah K., ISG Tech", "Ambiance 5/5"], ["Les profs sont des pros passionnés et on est vraiment soutenus sur nos projets.", "Lucas P., École de Design", "Accompagnement 5/5"], ["Le réseau alumni commence à bien fonctionner : deux contacts pour mon alternance.", "Thomas D., Sup'Rennes", "Employabilité 4/5"]],
  [["Le rythme alternance/cours est costaud. Mieux vaut le savoir avant de signer.", "Inès B., ISG Tech", "Accompagnement 3/5"], ["Le suivi individuel s'est un peu perdu en milieu d'année, mais l'équipe écoute quand on le dit.", "Hugo M., Sup'Rennes", "Accompagnement 3/5"], ["Les intervenants viennent du métier, les cours sont concrets et à jour.", "Camille R., École de Design", "Cours 5/5"], ["Les débouchés annoncés sont loin de la réalité : le réseau reste à construire.", "Nina A., ISG Tech", "Employabilité 2/5"]],
];

const fr = (n: number, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

function useCount(target: number, ms = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0, t0 = 0;
    const step = (t: number) => { if (!t0) t0 = t; const p = Math.min((t - t0) / ms, 1); setV(target * (1 - (1 - p) ** 3)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Form({ profil, ph, cta }: { profil: string; ph: string; cta: string }) {
  const [email, setEmail] = useState("");
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setSt("sending");
    try {
      const r = await fetch("https://formspree.io/f/xjyrygoz", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email, profil }) });
      setSt(r.ok ? "ok" : "error");
    } catch { setSt("error"); }
  }
  if (st === "ok") return <p className="wp-ok" role="status">Merci, c'est noté. On vous écrit dès l'ouverture de la bêta.</p>;
  return (
    <form className="wp-form" onSubmit={submit}>
      <div className="wp-row">
        <input type="email" required placeholder={ph} aria-label="Adresse email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={st === "sending"} />
        <button type="submit" disabled={st === "sending"}>{st === "sending" ? "Envoi…" : cta}</button>
      </div>
      {st === "error" && <p className="wp-err" role="alert">Une erreur est survenue, merci de réessayer.</p>}
      <p className="wp-note">Aucun spam. Un seul email à l'ouverture de la bêta.</p>
    </form>
  );
}

function SchoolCard() {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  useEffect(() => { if (pause) return; const t = setInterval(() => setI((v) => (v + 1) % schools.length), 5000); return () => clearInterval(t); }, [pause]);
  const s = schools[i];
  const g = useCount(s.g, 900);
  return (
    <div onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      <article className="wp-card" key={s.name}>
        <div className="wp-card-head"><div><p className="wp-strong">{s.name}</p><p className="wp-muted">{s.n} avis vérifiés</p></div><span className="wp-stamp">Certifié</span></div>
        <p className="wp-score"><b>{fr(g, 1)}</b> / 5</p>
        <ul className="wp-bars">
          {s.s.map(([n, v]) => (<li key={n}><span>{n}</span><span className="wp-track"><span style={{ width: `${(v / 5) * 100}%` }} /></span><strong>{fr(v, 1)}</strong></li>))}
        </ul>
        <p className="wp-ai">Synthèse IA : {s.ai}</p>
      </article>
      <div className="wp-dots">{schools.map((x, k) => (<button key={x.name} aria-label={x.name} onClick={() => setI(k)} className={k === i ? "on" : ""} />))}</div>
    </div>
  );
}

function Dash() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % alerts.length), 4000); return () => clearInterval(t); }, []);
  const sat = useCount(4.2, 1400), n = useCount(124, 1400);
  return (
    <aside className="wp-card wp-dash" aria-label="Aperçu du tableau de bord">
      <div className="wp-card-head"><span className="wp-strong">Tableau de bord · Sup'Rennes</span><span className="wp-live">En direct</span></div>
      <div className="wp-kpis">
        <div><small>Satisfaction</small><b>{fr(sat, 1)}</b><em> ▲ +0,2</em></div>
        <div><small>Accompagnement</small><b>3,8</b><em> ▼ −0,3</em></div>
        <div><small>Avis vérifiés</small><b>{fr(n)}</b></div>
      </div>
      <svg viewBox="0 0 300 90" role="img" aria-label="Satisfaction en hausse, accompagnement en baisse">
        <path className="a" pathLength={1} d="M0 60 L60 52 L120 48 L180 38 L240 30 L300 24" />
        <path className="b" pathLength={1} d="M0 30 L60 34 L120 32 L180 48 L240 58 L300 66" />
      </svg>
      <p className="wp-alert" key={i} role="status">⚠ {alerts[i]}</p>
    </aside>
  );
}

export default function Waitlist() {
  const [side, setSide] = useState<Side>("student");
  useEffect(() => { if (window.location.hash === "#ecoles") setSide("school"); }, []);
  const pick = (s: Side) => { setSide(s); history.replaceState(null, "", s === "school" ? "#ecoles" : "#etudiants"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const c = C[side];

  return (
    <div className="wp-page">
      <header className="wp-nav">
        <span className="wp-brand">{BRAND}</span>
        <div className="wp-switch" role="tablist" aria-label="Choisir son profil" data-side={side}>
          <button role="tab" aria-selected={side === "student"} onClick={() => pick("student")}>Étudiants</button>
          <button role="tab" aria-selected={side === "school"} onClick={() => pick("school")}>Écoles</button>
        </div>
        <a href="#rejoindre" className="wp-join">Rejoindre la bêta</a>
      </header>

      <div key={side} className="wp-view" role="tabpanel">
        <section className="wp-hero">
          <div id="rejoindre">
            <p className="wp-pill wp-rise"><i /> {c.pill}</p>
            <h1 className="wp-rise" style={{ ["--d" as string]: ".1s" }}>{c.h1}</h1>
            <p className="wp-lead wp-rise" style={{ ["--d" as string]: ".2s" }}>{c.lead}</p>
            <div className="wp-rise" style={{ ["--d" as string]: ".3s" }}><Form profil={c.profil} ph={c.ph} cta={c.cta} /></div>
          </div>
          {side === "student" ? <SchoolCard /> : <Dash />}
          <button className="wp-more" onClick={() => document.getElementById("suite")?.scrollIntoView({ behavior: "smooth" })}>
            Voir comment ça marche
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </span>
          </button>
        </section>
        <div id="suite" className="wp-anchor" />

        {side === "school" && (
          <section className="wp-stats">
            <div className="wp-wrap">
              <h2>La transparence devient un critère de choix.</h2>
              <div className="wp-stat-row">
                <div><b>25,8 %</b><p>des étudiants en France sont dans le privé</p></div>
                <div><b>108</b><p>établissements privés recensés dans la métropole rennaise</p></div>
                <div><b>33 %</b><p>de ruptures brutes de contrats d'apprentissage fin 2025</p></div>
              </div>
              <p className="wp-src">Sources : Ministère / SIES, Audiar, DARES. Chiffres de contexte, à actualiser avant toute publication commerciale.</p>
            </div>
          </section>
        )}

        <section className="wp-wrap wp-section">
          <h2>{c.trioTitle}</h2>
          <div className="wp-trio">{c.trio.map(([t, d]) => (<article key={t}><h3>{t}</h3><p>{d}</p></article>))}</div>
        </section>

        {side === "student" && (
          <section className="wp-section">
            <div className="wp-wrap"><h2>Ce que vivent vraiment les étudiants.</h2><p className="wp-muted wp-sub">Exemples d'avis fictifs, pour montrer à quoi ressemblera la plateforme.</p></div>
            <div className="wp-wall">
              {wall.map((row, r) => (
                <div className={`wp-wall-row ${r ? "rev" : ""}`} key={r}>
                  {[0, 1].map((k) => (
                    <div className="wp-wall-set" key={k} aria-hidden={k === 1}>
                      {row.map(([q, who, tag]) => (<article className="wp-rv" key={q + k}><p>« {q} »</p><div className="wp-rv-foot"><span>{who}</span><span className="wp-ok-tag">✓ Étudiant vérifié</span></div><span className="wp-tag">{tag}</span></article>))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="wp-wrap wp-section">
          <h2>{c.stepsTitle}</h2>
          <ol className="wp-steps">{c.steps.map(([t, d], i) => (<li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>))}</ol>
        </section>

        <section className="wp-final">
          <h2>{c.final}</h2>
          <Form profil={c.profil} ph={c.ph} cta={c.cta} />
          <p className="wp-alt">{side === "student" ? "Tu représentes une école ?" : "Vous êtes étudiant ?"} <button onClick={() => pick(side === "student" ? "school" : "student")}>C'est par ici</button></p>
        </section>
      </div>

      <footer className="wp-foot"><span>{BRAND}, prototype de démonstration</span><span>Avis et données fictifs</span></footer>
    </div>
  );
}