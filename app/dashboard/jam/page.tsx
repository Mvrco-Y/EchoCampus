"use client";
// app/dashboard/jam/page.tsx
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSchool } from '../../../lib/data';
import './jam.css';

const DURATIONS = ['1 jour', '3 jours', '1 semaine'];
const PAST = [
  { id: 'p1', title: 'Collecte Octobre · Bachelor 3 RH', date: '14 oct. 2026', n: 87, avg: '+0.3' },
  { id: 'p2', title: 'Collecte Septembre · Master 1', date: '22 sept. 2026', n: 64, avg: '+0.1' },
];
const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'session';
const r1 = (n: number) => Math.round(n * 10) / 10;

// Faux QR (motif déterministe, non scannable) : à remplacer par qrcode.react
function Qr({ seed }: { seed: string }) {
  const N = 25;
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; };
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  const cells: [number, number][] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push([x, y]);
  const finders = [[0, 0], [N - 7, 0], [0, N - 7]];
  return (
    <svg viewBox="-1 -1 27 27" className="jm-qr-svg" shapeRendering="crispEdges" role="img" aria-label="QR code de la session">
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
      {finders.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" strokeWidth="1" className="jm-qr-ring" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
    </svg>
  );
}

export default function JamAvis() {
  const school = getSchool('sup-rennes');
  const programs = school?.programs ?? [];

  const [name, setName] = useState('');
  const [target, setTarget] = useState('all');
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [goal, setGoal] = useState(100);
  const [launched, setLaunched] = useState(false);
  const [ended, setEnded] = useState(false);
  const [count, setCount] = useState(0);
  const [feed, setFeed] = useState<{ id: number; prog: string }[]>([]);
  const [copied, setCopied] = useState(false);

  const slug = slugify(name || 'session');
  const link = `https://echocampus.fr/jam/${slug}`;
  const targetName = programs.find((p) => p.id === target)?.name ?? 'Toutes les formations';

  // Simulation des réponses qui arrivent en direct
  useEffect(() => {
    if (!launched || ended || count >= goal) return;
    const t = setInterval(() => {
      setCount((c) => Math.min(goal, c + 1 + (Math.random() < 0.4 ? 1 : 0)));
      const pool = target === 'all' ? programs.map((p) => p.name) : [targetName];
      const prog = pool[Math.floor(Math.random() * pool.length)] ?? targetName;
      setFeed((f) => [{ id: Date.now(), prog }, ...f].slice(0, 5));
    }, 2200);
    return () => clearInterval(t);
  }, [launched, ended, count, goal, target, targetName, programs]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); } catch { /* ignoré */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const reset = () => { setLaunched(false); setEnded(false); setCount(0); setFeed([]); setName(''); };

  const pct = Math.min(100, Math.round((count / goal) * 100));
  const C = 2 * Math.PI * 52;
  const delta = [0.2, 0.4, -0.1, 0.3];
  const results = school
    ? [
        { label: 'Cours', b: school.scores.courses }, { label: 'Accompagnement', b: school.scores.support },
        { label: 'Ambiance', b: school.scores.atmosphere }, { label: 'Employabilité', b: school.scores.employability },
      ].map((x, i) => ({ ...x, a: r1(Math.min(5, x.b + delta[i])) }))
    : [];

  return (
    <main className="jm-root">
      <Link href="/dashboard" className="jm-back">← Retour au dashboard</Link>

      <header className="jm-header">
        <span className="jm-badge">Offre Pro · Sessions sur campus</span>
        <h1>Jam d&apos;avis</h1>
        <p>Une session de collecte sur votre campus : un QR code, quelques minutes, des avis vérifiés qui arrivent en direct.</p>
      </header>

      {/* ---------- 1. Configuration ---------- */}
      {!launched && (
        <section className="jm-grid">
          <article className="jm-card">
            <h2>1. Configurer la session</h2>
            <label className="jm-field">Nom de la session
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Collecte Janvier - Bachelor 3" />
            </label>
            <label className="jm-field">Formation ciblée
              <select value={target} onChange={(e) => setTarget(e.target.value)}>
                <option value="all">Toutes les formations</option>
                {programs.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            <div className="jm-field">Durée de validité du lien
              <div className="jm-chips">
                {DURATIONS.map((d) => (
                  <button key={d} type="button" className={d === duration ? 'is-on' : ''} onClick={() => setDuration(d)}>{d}</button>
                ))}
              </div>
            </div>
            <label className="jm-field">Objectif de réponses : <b>{goal}</b>
              <input type="range" min={20} max={300} step={10} value={goal} onChange={(e) => setGoal(Number(e.target.value))} />
            </label>
            <button className="jm-btn jm-btn-big" onClick={() => setLaunched(true)}>Générer le lien de collecte →</button>
          </article>

          <article className="jm-card jm-preview">
            <h2>Aperçu</h2>
            <div className="jm-qr"><Qr seed={slug} /></div>
            <p className="jm-link-preview">{link}</p>
            <p className="jm-note">Le QR et le lien se mettent à jour avec le nom de la session.</p>
          </article>
        </section>
      )}

      {/* ---------- 2. Session en direct ---------- */}
      {launched && !ended && (
        <section className="jm-grid">
          <article className="jm-card jm-share">
            <span className="jm-live"><i /> Session en cours</span>
            <h2>{name || 'Session sans nom'}</h2>
            <p className="jm-muted">{targetName} · valide {duration}</p>
            <div className="jm-qr"><Qr seed={slug} /></div>
            <p className="jm-muted">Faites scanner ce code ou partagez le lien.</p>
            <div className="jm-linkbox">
              <input readOnly value={link} aria-label="Lien de la session" />
              <button className="jm-btn jm-btn-sm" onClick={copy}>{copied ? 'Copié ✓' : 'Copier'}</button>
            </div>
            <button className="jm-btn jm-btn-ghost" onClick={() => window.print()}>Imprimer l&apos;affiche</button>
          </article>

          <article className="jm-card jm-liveboard">
            <h2>Réponses en direct</h2>
            <div className="jm-ring" role="img" aria-label={`${pct}% de l'objectif`}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" className="jm-ring-bg" />
                <circle cx="60" cy="60" r="52" className="jm-ring-fg" style={{ strokeDasharray: `${(pct / 100) * C} ${C}` }} />
              </svg>
              <strong>{count}</strong>
              <span>sur {goal}</span>
            </div>
            <p className="jm-pct">{pct >= 100 ? 'Objectif atteint 🎉' : `${pct}% de l'objectif`}</p>
            <ul className="jm-feed">
              {feed.length === 0 && <li className="jm-muted">En attente des premières réponses…</li>}
              {feed.map((f) => (
                <li key={f.id}><i /> Un étudiant vient de répondre <small>· {f.prog}</small></li>
              ))}
            </ul>
            <button className="jm-btn jm-btn-danger" onClick={() => setEnded(true)}>Terminer la session</button>
          </article>
        </section>
      )}

      {/* ---------- 3. Résultats ---------- */}
      {ended && (
        <section className="jm-card jm-end">
          <span className="jm-badge">Session terminée</span>
          <h2>{count} avis collectés</h2>
          <p className="jm-muted">Après modération, ils s&apos;ajoutent à votre fiche publique. Voici l&apos;effet estimé sur vos notes :</p>
          <ul className="jm-results">
            {results.map((r) => {
              const d = r1(r.a - r.b);
              return (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <em>{r.b.toFixed(1)} → <b>{r.a.toFixed(1)}</b></em>
                  <i className={d > 0 ? 'is-up' : 'is-down'}>{d > 0 ? `▲ +${d}` : `▼ ${d}`}</i>
                </li>
              );
            })}
          </ul>
          <div className="jm-row">
            <button className="jm-btn" onClick={reset}>Nouvelle session</button>
            <Link href="/dashboard" className="jm-btn jm-btn-ghost">Retour au dashboard</Link>
          </div>
        </section>
      )}

      {/* ---------- Historique ---------- */}
      <section className="jm-hist">
        <h2>Sessions précédentes</h2>
        <ul>
          {PAST.map((p) => (
            <li key={p.id}>
              <div><strong>{p.title}</strong><small>{p.date}</small></div>
              <span className="jm-pill">{p.n} avis</span>
              <span className="jm-up">▲ {p.avg} pt</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="jm-info">
        <strong>💡 Le saviez-vous ?</strong> Lors de notre pilote à Sup&apos;Rennes, <b>124 avis vérifiés</b> ont été collectés en 2 heures avec cette méthode.
      </div>
      <p className="jm-demo">Réponses en direct, QR et sessions précédentes : données de démonstration.</p>
    </main>
  );
}