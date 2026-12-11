// app/ecoles/page.tsx
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSchools } from '../../lib/data';
import './ecoles.css';

const CRITERIA = [
  { key: 'courses', label: 'Cours' },
  { key: 'support', label: 'Accompagnement' },
  { key: 'atmosphere', label: 'Ambiance' },
  { key: 'employability', label: 'Employabilité' },
] as const;
type Key = (typeof CRITERIA)[number]['key'];

// Recherche sans accents ni majuscules
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const initials = (name: string) =>
  name.split(/[\s'’-]+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// Tes images dans public/ecoles/ (noms EXACTS, majuscules comprises : la prod les distingue).
// "match" = un mot du nom ou de l'id de l'école. L'ordre compte : le premier qui correspond gagne.
const IMAGES = [
  { match: 'epitech',  logo: 'Epitech-logo.png',        cover: 'Epitech-cover.png' },
  { match: 'isg',      logo: 'ISG-logo.png',            cover: 'Isg-cover.png' },
  { match: 'tunon',    logo: 'Tunon-logo.png',          cover: 'Tunon-cover.png' },
  { match: 'win',      logo: 'Win-logo.png',            cover: 'win-cover.png' },
  { match: 'business', logo: 'BusinessSchool-logo.png', cover: 'BusinessSchool-cover.png' },
];

function imagesFor(id: string, name: string, logoField: string) {
  const words = norm(`${name} ${id}`).split(/[^a-z0-9]+/);
  const f = IMAGES.find((i) => words.includes(i.match));
  return {
    logo: /^(\/|https?:)/.test(logoField) ? logoField : `/ecoles/${f ? f.logo : `${id}-logo.png`}`,
    cover: `/ecoles/${f ? f.cover : `${id}-cover.png`}`,
  };
}

export default function Ecoles() {
  const schools = getSchools();
  const [searchTerm, setSearchTerm] = useState('');
  const [strong, setStrong] = useState<Key[]>([]);
  const [minScore, setMinScore] = useState(0);
  const [sort, setSort] = useState('score');

  // Reprend la recherche envoyée depuis l'accueil (/ecoles?q=...)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) setSearchTerm(q);
  }, []);

  const toggle = (k: Key) =>
    setStrong((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  const filteredSchools = schools
    .filter((s) => norm(s.name).includes(norm(searchTerm.trim())))
    .filter((s) => Number(s.globalScore) >= minScore)
    .filter((s) => strong.every((k) => s.scores[k] >= 4))
    .sort((a, b) =>
      strong.length
        ? b.scores[strong[0]] - a.scores[strong[0]]
        : sort === 'avis'
        ? b.reviewCount - a.reviewCount
        : sort === 'nom'
        ? a.name.localeCompare(b.name)
        : Number(b.globalScore) - Number(a.globalScore)
    );

  const activeFilters = (searchTerm ? 1 : 0) + strong.length + (minScore > 0 ? 1 : 0);
  const reset = () => { setSearchTerm(''); setStrong([]); setMinScore(0); };
  const totalReviews = schools.reduce((n, s) => n + s.reviewCount, 0);

  return (
    <div className="ecoles-container">
      <header className="ecoles-header">
        {/* Formes décoratives animées */}
        <span className="deco deco-sun" aria-hidden="true" />
        <span className="deco deco-ring" aria-hidden="true" />
        <span className="deco deco-square" aria-hidden="true" />
        <span className="deco deco-dot" aria-hidden="true" />
        <span className="deco deco-pill" aria-hidden="true" />

        <p className="ecoles-kicker">Annuaire</p>
        <h1 className="ecoles-title">
          Trouve l&apos;école qui <span className="hl">te ressemble.</span>
        </h1>
        <p className="ecoles-subtitle">
          Découvrez les retours vérifiés des étudiants sur les établissements.
        </p>

        <input
          type="text"
          placeholder="Rechercher une école (ex: Sup'Rennes, ISG...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <ul className="ecoles-stats">
          <li><strong>{schools.length}</strong> écoles</li>
          <li><strong>{totalReviews}</strong> avis vérifiés</li>
          <li><strong>4</strong> critères notés</li>
        </ul>
      </header>

      {/* Bandeau de logos qui défile */}
      <div className="ecoles-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...schools, ...schools, ...schools, ...schools].map((s, i) => {
            const img = imagesFor(s.id, s.name, s.logo);
            return (
              <span className="marquee-item" key={i}>
                <span className="marquee-logo">
                  <span>{initials(s.name)}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.logo} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </span>
                {s.name}
              </span>
            );
          })}
        </div>
      </div>

      <div className="ecoles-filters">
        <div className="filter-block">
          <p className="filter-label">Forte en <small>(4/5 et plus)</small></p>
          <div className="filter-chips">
            {CRITERIA.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`filter-chip${strong.includes(c.key) ? ' is-on' : ''}`}
                aria-pressed={strong.includes(c.key)}
                onClick={() => toggle(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <label className="filter-block filter-range">
          <span className="filter-label">
            Note minimum <strong>{minScore > 0 ? `${minScore.toFixed(1)}/5` : 'toutes'}</strong>
          </span>
          <input type="range" min={0} max={5} step={0.5} value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))} />
        </label>

        <label className="filter-block">
          <span className="filter-label">Trier par</span>
          <select className="filter-select" value={sort} onChange={(e) => setSort(e.target.value)} disabled={strong.length > 0}>
            <option value="score">Meilleure note</option>
            <option value="avis">Plus d&apos;avis</option>
            <option value="nom">Ordre alphabétique</option>
          </select>
        </label>
      </div>

      <div className="ecoles-meta">
        <p><strong>{filteredSchools.length}</strong> école{filteredSchools.length > 1 ? 's' : ''}</p>
        {activeFilters > 0 && (
          <button type="button" className="filter-reset" onClick={reset}>
            Réinitialiser ({activeFilters})
          </button>
        )}
      </div>

      <div className="ecoles-grid">
        {filteredSchools.length > 0 ? (
          filteredSchools.map((school, i) => {
            const img = imagesFor(school.id, school.name, school.logo);
            const best = CRITERIA.reduce((a, c) => (school.scores[c.key] > school.scores[a.key] ? c : a), CRITERIA[0]);
            return (
              <Link
                href={`/ecoles/${school.id}`}
                key={school.id}
                className="school-card"
                data-tone={i % 5}
                style={{ ['--i' as string]: i }}
              >
                <div className="school-cover">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.cover} alt="" loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/ecoles/certifie.png" alt="Avis certifiés par Echo Campus" className="school-stamp" />
                  <span className="school-badge">
                    {Number(school.globalScore).toFixed(1)}<small>/5</small>
                  </span>
                </div>

                <div className="school-card-header">
                  <span className="school-logo">
                    <span className="school-initials">{initials(school.name)}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.logo} alt="" loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </span>
                  <h2 className="school-name">{school.name}</h2>
                </div>

                {school.aiSummary && <p className="school-summary">{school.aiSummary}</p>}

                <div className="school-strength">
                  <span>Point fort</span>
                  <strong>{best.label}</strong>
                </div>

                <div className="school-card-footer">
                  <span className="review-count">{school.reviewCount} avis vérifiés</span>
                  <span className="card-link">Voir la fiche →</span>
                </div>
              </Link>
            );
          })
        ) : (
          <p className="no-results">Aucune école ne correspond à votre recherche.</p>
        )}
      </div>
    </div>
  );
}