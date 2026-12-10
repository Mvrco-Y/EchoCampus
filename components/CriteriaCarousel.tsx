"use client";
import { useRef } from "react";

const criteria = [
  { name: "Cours", text: "Qualité pédagogique, intervenants, charge de travail.", q: "Les profs sont des professionnels passionnés." },
  { name: "Accompagnement", text: "Suivi individuel, aide aux stages, écoute de l'équipe.", q: "Dommage que la recherche de stage ne soit pas plus suivie." },
  { name: "Ambiance", text: "Vie de campus, entraide, bien-être au quotidien.", q: "On s'y sent vraiment bien, l'ambiance est géniale." },
  { name: "Employabilité", text: "Insertion, réseau alumni, débouchés réels.", q: "Le réseau alumni commence à bien fonctionner." },
];

export default function CriteriaCarousel() {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <div>
      <div className="cc-head">
        <h2>Quatre critères, mesurés auprès de vrais étudiants.</h2>
        <div className="cc-btns">
          <button onClick={() => go(-1)} aria-label="Critère précédent">←</button>
          <button onClick={() => go(1)} aria-label="Critère suivant">→</button>
        </div>
      </div>
      <ul className="cc-row" ref={ref}>
        {criteria.map((c) => (
          <li className="cc-card" key={c.name}>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <p className="cc-q">« {c.q} »</p>
          </li>
        ))}
      </ul>
    </div>
  );
}