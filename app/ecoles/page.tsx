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
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const initials = (name: string) =>
  name.split(/[\s'’-]+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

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

  return (
    <div className="ecoles-container">
      <div className="ecoles-header">
        <p className="ecoles-kicker">Annuaire</p>
        <h1 className="ecoles-title">Trouve l&apos;école qui te ressemble.</h1>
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
            const logoSrc = /^(\/|https?:)/.test(school.logo) ? school.logo : `/ecoles/${school.id}/logo.png`;
            return (
              <Link href={`/ecoles/${school.id}`} key={school.id} className="school-card">
                <div className="school-cover" data-tone={i % 4}>
                  {/* Photo facultative : public/ecoles/<id>/cover.jpg */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/ecoles/${school.id}/cover.jpg`} alt="" loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  <span className="school-badge">
                    {Number(school.globalScore).toFixed(1)}<small>/5</small>
                  </span>
                </div>

                <div className="school-card-header">
                  <span className="school-logo">
                    <span className="school-initials">{initials(school.name)}</span>
                    {/* Logo facultatif : public/ecoles/<id>/logo.png */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoSrc} alt="" loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </span>
                  <h2 className="school-name">{school.name}</h2>
                </div>

                <ul className="school-scores-mini">
                  {CRITERIA.map((c) => (
                    <li key={c.key} className={strong.includes(c.key) ? 'is-hot' : ''}>
                      <span>{c.label}</span>
                      <i><b style={{ width: `${(school.scores[c.key] / 5) * 100}%` }} /></i>
                      <strong>{school.scores[c.key]}</strong>
                    </li>
                  ))}
                </ul>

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