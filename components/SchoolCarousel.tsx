"use client";
import { useEffect, useState } from "react";
import { useCountUp, fr } from "./useCountUp";

const schools = [
  { name: "Sup'Rennes Business School", reviews: 124, global: 4.2,
    scores: [["Cours", 4.5], ["Accompagnement", 3.8], ["Ambiance", 4.0], ["Employabilité", 4.5]] as [string, number][],
    ai: "Excellents cours et employabilité. Point de vigilance : le suivi pendant les stages." },
  { name: "ISG Tech", reviews: 89, global: 3.5,
    scores: [["Cours", 3.2], ["Accompagnement", 3.8], ["Ambiance", 4.5], ["Employabilité", 2.5]] as [string, number][],
    ai: "Très bonne ambiance. Les étudiants s'inquiètent des débouchés et du réseau alumni." },
  { name: "École de Design de Bretagne", reviews: 45, global: 4.8,
    scores: [["Cours", 4.9], ["Accompagnement", 4.7], ["Ambiance", 4.8], ["Employabilité", 4.8]] as [string, number][],
    ai: "Retours unanimes sur la qualité des cours et le soutien aux projets. Aucune alerte." },
];

export default function SchoolCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % schools.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  const s = schools[i];
  const score = useCountUp(s.global, true, 900);

  return (
    <div className="sc" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
         onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <article className="sc-card" key={s.name} aria-label={`Fiche de ${s.name}`}>
        <div className="sc-head">
          <div>
            <p className="sc-name">{s.name}</p>
            <p className="sc-meta">{s.reviews} avis vérifiés</p>
          </div>
          <span className="stamp">Certifié</span>
        </div>
        <p className="sc-score"><span>{fr(score, 1)}</span> / 5</p>
        <ul className="sc-bars">
          {s.scores.map(([n, v]) => (
            <li key={n}>
              <span>{n}</span>
              <span className="sc-track" aria-hidden="true">
                <span className="sc-fill" style={{ width: `${(v / 5) * 100}%` }} />
              </span>
              <span className="sc-val">{fr(v, 1)}</span>
            </li>
          ))}
        </ul>
        <p className="sc-ai">Synthèse IA : {s.ai}</p>
      </article>
      <div className="sc-dots" role="group" aria-label="Choisir une école">
        {schools.map((x, k) => (
          <button key={x.name} onClick={() => setI(k)} aria-label={x.name} aria-current={k === i} className={k === i ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}