"use client";
// app/dashboard/page.tsx
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSchool } from '../../lib/data';
import { imagesFor } from '../ecoles/[id]/fiche-extra';
import { DashboardCover, DashboardLogo } from './DashboardHeader';
import './dashboard.css';

const CRITERIA = [
  { key: 'courses', label: 'Cours' },
  { key: 'support', label: 'Accompagnement' },
  { key: 'atmosphere', label: 'Ambiance' },
  { key: 'employability', label: 'Employabilité' },
] as const;

const NETWORK = { courses: 3.9, support: 3.6, atmosphere: 4.0, employability: 3.7 };
const MONTHS = ['Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
const THEMES = [
  { t: 'Ambiance & vie campus', n: 46, mood: 'pos' },
  { t: 'Suivi alternance / stage', n: 24, mood: 'neg' },
  { t: 'Rythme projets de groupe', n: 18, mood: 'neu' },
  { t: 'Qualité des intervenants', n: 35, mood: 'pos' },
  { t: 'Charge de travail', n: 13, mood: 'neg' },
];
const ACTIONS = [
  'Mettre en place un point de suivi alternance / tuteur par promotion dès la rentrée.',
  'Équilibrer le calendrier des rendus de groupe avec les semaines en entreprise.',
  'Organiser un jam d’avis flash sur les promotions en baisse sous 30 jours.',
];

const clamp = (n: number) => Math.min(5, Math.max(0, n));
const r1 = (n: number) => Math.round(n * 10) / 10;
const trendLabel = { up: '▲ En hausse', down: '▼ En baisse', stable: '● Stable' } as const;

export default function Dashboard() {
  const router = useRouter();
  const school = getSchool('mydigitalschool');
  const [prog, setProg] = useState('all');
  const [done, setDone] = useState<string[]>([]);

  if (!school) return <main className="db-root"><p>Erreur de chargement.</p></main>;

  const img = imagesFor(school.id, school.name, school.logo);
  const programs = school.programs ?? [];
  const current = programs.find((p) => p.id === prog);
  const score = current ? current.score : Number(school.globalScore);
  const offset = current ? current.score - Number(school.globalScore) : 0;
  const scores = CRITERIA.map((c) => ({ ...c, v: r1(clamp(school.scores[c.key] + offset)), net: NETWORK[c.key] }));
  const best = scores.reduce((a, c) => (c.v - c.net > a.v - a.net ? c : a), scores[0]);

  const slope = current?.trend === 'up' ? 0.12 : current?.trend === 'down' ? -0.12 : 0.03;
  const wob = [0.05, -0.04, 0.03, -0.02, 0.02, 0];
  const series = MONTHS.map((_, i) => r1(clamp(score - slope * (5 - i) + wob[i])));
  const X = (i: number) => 50 + i * 100;
  const Y = (v: number) => Math.max(20, 190 - ((v - 2) / 3) * 170);
  const line = series.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v)}`).join(' ');
  const area = `${line} L${X(5)} 200 L${X(0)} 200 Z`;
  const delta = r1(series[5] - series[2]);

  const alerts = [
    ...programs.filter((p) => p.trend === 'down').map((p) => ({
      id: `d-${p.id}`, level: 'high', title: `Baisse sur ${p.name}`,
      text: `Note à ${p.score}/5, tendance à la baisse. Thème détecté : « suivi alternance & charge projets ».`,
    })),
    { id: 'jam', level: 'mid', title: 'Aucun jam depuis 30 jours', text: 'Une session de collecte relance la participation et fiabilise vos moyennes.' },
    { id: 'good', level: 'good', title: `Point fort : ${best.label}`, text: `${best.v}/5, au-dessus de la moyenne du réseau (${best.net}).` },
  ].filter((a) => !done.includes(a.id));

  const maxTheme = Math.max(...THEMES.map((t) => t.n));

  const exportCsv = () => {
    const rows = [['Formation', 'Avis', 'Score', 'Tendance'], ...programs.map((p) => [p.name, p.reviews, p.score, p.trend])];
    const blob = new Blob([rows.map((r) => r.join(';')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'echocampus-mydigitalschool.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="db-root">
      <section className="db-hero">
        <div className="db-cover">
          <DashboardCover src={img.cover} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ecoles/certifie.png" alt="Partenaire certifié EchoCampus" className="db-stamp" />
        </div>
        <Link href={`/ecoles/${school.id}`} className="db-public-link">Voir la fiche publique ↗</Link>

        <div className="db-head">
          <DashboardLogo src={img.logo} name={school.name} />
          <div className="db-id">
            <span className="db-badge">✓ Partenaire certifié · Pro</span>
            <h1>{school.name}</h1>
            <p>Espace école · {school.reviewCount} avis vérifiés</p>
            <div className="db-actions">
              <Link href="/dashboard/jam" className="db-btn">Lancer un jam d&apos;avis</Link>
              <button className="db-btn db-btn-ghost" onClick={exportCsv}>Exporter (CSV)</button>
              <button className="db-btn db-btn-ghost" onClick={() => router.push('/')}>Déconnexion</button>
            </div>
          </div>
        </div>
      </section>

      <div className="db-tabs" role="tablist" aria-label="Formation">
        <button role="tab" aria-selected={prog === 'all'} className={prog === 'all' ? 'is-on' : ''} onClick={() => setProg('all')}>Toutes les formations</button>
        {programs.map((p) => (
          <button key={p.id} role="tab" aria-selected={prog === p.id} className={prog === p.id ? 'is-on' : ''} onClick={() => setProg(p.id)}>{p.name}</button>
        ))}
      </div>

      <section className="db-kpis">
        <article className="db-kpi" data-c="0">
          <p>Satisfaction</p>
          <strong>{score.toFixed(1)}<small>/5</small></strong>
          <span className={`db-delta ${delta >= 0 ? 'is-up' : 'is-down'}`}>{delta >= 0 ? '▲ +' : '▼ '}{delta} sur 3 mois</span>
        </article>
        <article className="db-kpi" data-c="1">
          <p>Avis vérifiés</p>
          <strong>{current ? current.reviews : school.reviewCount}</strong>
          <span className="db-delta is-up">▲ +12 ce mois-ci</span>
        </article>
        <article className="db-kpi" data-c="2">
          <p>Recommandation</p>
          <strong>{Math.round((score / 5) * 100 - 4)}<small>%</small></strong>
          <span className="db-delta">recommanderaient l&apos;école</span>
        </article>
        <article className="db-kpi" data-c="3">
          <p>Taux de réponse</p>
          <strong>38<small>%</small></strong>
          <span className="db-delta">des étudiants invités</span>
        </article>
      </section>

      <section className="db-grid2">
        <article className="db-card">
          <h2>Évolution de la satisfaction</h2>
          <svg className="db-chart" viewBox="0 0 600 230" role="img" aria-label="Courbe d'évolution sur 6 mois">
            {[2, 3, 4, 5].map((g) => (
              <g key={g}>
                <line x1="30" x2="580" y1={Y(g)} y2={Y(g)} className="db-grid" />
                <text x="4" y={Y(g) + 4} className="db-axis">{g}</text>
              </g>
            ))}
            <path d={area} className="db-area" />
            <path d={line} className="db-line" pathLength={1} />
            {series.map((v, i) => (
              <g key={i}>
                <circle cx={X(i)} cy={Y(v)} r="6" className="db-dot" />
                <text x={X(i)} y={Y(v) - 14} className="db-val" textAnchor="middle">{v}</text>
                <text x={X(i)} y="222" className="db-axis" textAnchor="middle">{MONTHS[i]}</text>
              </g>
            ))}
          </svg>
        </article>

        <article className="db-card">
          <h2>Critères vs réseau</h2>
          <ul className="db-crit">
            {scores.map((c, i) => {
              const d = r1(c.v - c.net);
              return (
                <li key={c.key} data-c={i}>
                  <div className="db-crit-top"><span>{c.label}</span><b>{c.v}</b><i className={d >= 0 ? 'is-up' : 'is-down'}>{d >= 0 ? `+${d}` : d}</i></div>
                  <div className="db-bar">
                    <b style={{ width: `${(c.v / 5) * 100}%` }} />
                    <em style={{ left: `${(c.net / 5) * 100}%` }} title={`Moyenne réseau ${c.net}`} />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="db-note">Le trait vertical marque la moyenne du réseau.</p>
        </article>
      </section>

      <section className="db-grid2 db-grid2-b">
        <article className="db-card">
          <h2>Alertes de l&apos;IA</h2>
          {alerts.length === 0 ? (
            <p className="db-muted">Tout est traité. Bien joué 🎉</p>
          ) : (
            <ul className="db-alerts">
              {alerts.map((a) => (
                <li key={a.id} className={`db-alert db-alert-${a.level}`}>
                  <div>
                    <strong>{a.title}</strong>
                    <p>{a.text}</p>
                  </div>
                  <button className="db-btn db-btn-sm db-btn-ghost" onClick={() => setDone((d) => [...d, a.id])}>Traité ✓</button>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="db-card">
          <h2>Thèmes dans les commentaires</h2>
          <ul className="db-themes">
            {THEMES.map((t) => (
              <li key={t.t} data-m={t.mood}>
                <span>{t.t}</span>
                <div className="db-bar"><b style={{ width: `${(t.n / maxTheme) * 100}%` }} /></div>
                <em>{t.n}</em>
              </li>
            ))}
          </ul>
          <p className="db-note">Vert : positif · Rose : à surveiller · Neutre : mitigé.</p>
        </article>
      </section>

      <section className="db-section">
        <h2 className="db-h2">Performance par formation</h2>
        <ul className="db-progs">
          {programs.map((p) => (
            <li key={p.id} className={prog === p.id ? 'is-on' : ''}>
              <button onClick={() => setProg(p.id)}>
                <div><strong>{p.name}</strong><small>{p.reviews} avis</small></div>
                <div className="db-bar"><b style={{ width: `${(p.score / 5) * 100}%` }} /></div>
                <span className="db-prog-score">{p.score}</span>
                <span className={`db-trend db-trend-${p.trend}`}>{trendLabel[p.trend]}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="db-section">
        <h2 className="db-h2">Derniers avis vérifiés</h2>
        {school.recentReviews.length === 0 ? (
          <p className="db-muted">Aucun avis détaillé à afficher pour le moment.</p>
        ) : (
          <ul className="db-revs">
            {school.recentReviews.map((r) => {
              const v = [r.scores.courses, r.scores.support, r.scores.atmosphere, r.scores.employability];
              return (
                <li key={r.id} className="db-rev">
                  <header><span>Étudiant vérifié · {r.date}</span><b>{(v.reduce((a, b) => a + b, 0) / 4).toFixed(1)}/5</b></header>
                  <p>« {r.comment} »</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="db-ai">
        <h2>Recommandations de l&apos;IA</h2>
        <p>{school.aiSummary}</p>
        <ol>{ACTIONS.map((a) => <li key={a}>{a}</li>)}</ol>
      </section>

      <section className="db-final">
        <h2>Plus d&apos;avis, plus vite</h2>
        <p>Lancez un jam d&apos;avis sur votre campus : un QR code, 5 minutes, des dizaines de réponses vérifiées.</p>
        <Link href="/dashboard/jam" className="db-btn db-btn-big">Lancer un jam d&apos;avis</Link>
      </section>

      <p className="db-demo">Évolution, thèmes, alertes, taux et recommandations : données de démonstration.</p>
    </main>
  );
}