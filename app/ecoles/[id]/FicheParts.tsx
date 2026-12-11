"use client";
// app/ecoles/[id]/FicheParts.tsx
// Parties interactives : images avec secours + liste d'avis (tri, anonymat).

import { useState } from 'react';

export function Cover({ src }: { src: string }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="fi-cover-img" src={src} alt="" onError={() => setOk(false)} />
  ) : null;
}

export function Logo({ src, name }: { src: string; name: string }) {
  const [ok, setOk] = useState(true);
  const ini = name.split(/[\s'’-]+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return (
    <div className="fi-logo">
      <span>{ini}</span>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Logo ${name}`} onError={() => setOk(false)} />
      )}
    </div>
  );
}

export type ReviewItem = {
  id: string; author: string; date: string; verified: boolean; comment: string; avg: number;
  scores: { label: string; value: number }[];
};

export function ReviewsList({ reviews }: { reviews: ReviewItem[] }) {
  const [sort, setSort] = useState('recent');
  const [anon, setAnon] = useState(false);

  const list = [...reviews].sort((a, b) =>
    sort === 'best' ? b.avg - a.avg : sort === 'worst' ? a.avg - b.avg : 0
  );

  return (
    <>
      <div className="fi-rev-tools">
        <label className="fi-select">
          Trier par
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="recent">Plus récents</option>
            <option value="best">Mieux notés</option>
            <option value="worst">Moins bien notés</option>
          </select>
        </label>
        <label className="fi-switch">
          <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
          <i /> Masquer les noms
        </label>
      </div>

      <ul className="fi-rev-list">
        {list.map((r) => (
          <li key={r.id} className="fi-rev">
            <div className="fi-rev-head">
              <span className="fi-avatar">{anon ? '?' : r.author.charAt(0).toUpperCase()}</span>
              <div>
                <strong>{anon ? 'Étudiant anonyme' : r.author}</strong>
                <small>{r.date}</small>
              </div>
              {r.verified && <span className="fi-verified">✓ Avis vérifié</span>}
              <span className="fi-rev-avg">{r.avg.toFixed(1)}<small>/5</small></span>
            </div>
            <p>« {r.comment} »</p>
            <ul className="fi-rev-scores">
              {r.scores.map((s) => (
                <li key={s.label}>{s.label} <b>{s.value}</b></li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}