// app/ecoles/[id]/page.tsx
import Link from 'next/link';
import { getSchool } from '../../../lib/data';
import { extraFor, imagesFor } from './fiche-extra';
import { Cover, Logo, ReviewsList, type ReviewItem } from './FicheParts';
import './fiche.css';

const CRITERIA = [
  { key: 'courses', label: 'Cours', hint: 'Qualité des enseignements' },
  { key: 'support', label: 'Accompagnement', hint: 'Suivi, écoute, aide' },
  { key: 'atmosphere', label: 'Ambiance', hint: 'Vie de campus, entraide' },
  { key: 'employability', label: 'Employabilité', hint: 'Stages, emploi, réseau' },
] as const;

const verdict = (n: number) => (n >= 4.5 ? 'Excellent' : n >= 4 ? 'Très bien' : n >= 3 ? 'Correct' : 'À améliorer');
const trendLabel = { up: '▲ En hausse', down: '▼ En baisse', stable: '● Stable' } as const;

export default async function FicheEcole({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const school = getSchool(id);

  if (!school) {
    return (
      <main className="fi-root fi-notfound">
        <h1>École introuvable</h1>
        <Link href="/ecoles" className="fi-btn">← Retour à l&apos;annuaire</Link>
      </main>
    );
  }

  const img = imagesFor(school.id, school.name, school.logo);
  const { jams, nextJam, events, tone } = extraFor(school);
  const score = Number(school.globalScore);
  const C = 2 * Math.PI * 52;

  const best = CRITERIA.reduce((a, c) => (school.scores[c.key] > school.scores[a.key] ? c : a), CRITERIA[0]);
  const worst = CRITERIA.reduce((a, c) => (school.scores[c.key] < school.scores[a.key] ? c : a), CRITERIA[0]);

  const reviews: ReviewItem[] = school.recentReviews.map((r) => {
    const vals = [r.scores.courses, r.scores.support, r.scores.atmosphere, r.scores.employability];
    return {
      id: r.id, author: r.author, date: r.date, verified: r.verified, comment: r.comment,
      avg: vals.reduce((a, b) => a + b, 0) / vals.length,
      scores: CRITERIA.map((c) => ({ label: c.label, value: r.scores[c.key] })),
    };
  });

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.name)}`;

  return (
    <main className="fi-root" data-tone={tone}>
      {/* ---------- Bannière ---------- */}
      <section className="fi-hero">
        <div className="fi-cover">
          <Cover src={img.cover} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ecoles/certifie.png" alt="Avis certifiés par Echo Campus" className="fi-stamp" />
        </div>
        <Link href="/ecoles" className="fi-back">← Toutes les écoles</Link>
      </section>

      {/* ---------- Identité ---------- */}
      <section className="fi-head">
        <Logo src={img.logo} name={school.name} />
        <div className="fi-id">
          <span className="fi-badge">✓ Avis certifiés par Echo Campus</span>
          <h1>{school.name}</h1>
          <p>{school.reviewCount} avis d&apos;étudiants vérifiés · Point fort : <strong>{best.label}</strong></p>
          <div className="fi-actions">
            <Link href={`/avis?ecole=${school.id}`} className="fi-btn">Donner mon avis</Link>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="fi-btn fi-btn-ghost">Voir sur la carte ↗</a>
          </div>
        </div>
        <div className="fi-ring" role="img" aria-label={`Note globale ${score.toFixed(1)} sur 5`}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="fi-ring-bg" />
            <circle cx="60" cy="60" r="52" className="fi-ring-fg" style={{ strokeDasharray: `${(score / 5) * C} ${C}` }} />
          </svg>
          <strong>{score.toFixed(1)}</strong>
          <span>sur 5</span>
        </div>
      </section>

      {/* ---------- Navigation ---------- */}
      <nav className="fi-nav" aria-label="Sections">
        <a href="#notes">Notes</a>
        <a href="#jam">Jam d&apos;avis</a>
        <a href="#avis">Avis</a>
        <a href="#evenements">Événements</a>
        <a href="#formations">Formations</a>
      </nav>

      {/* ---------- Notes + synthèse ---------- */}
      <section id="notes" className="fi-section">
        <h2>Les notes en détail</h2>
        <div className="fi-notes">
          {CRITERIA.map((c, i) => {
            const v = school.scores[c.key];
            return (
              <article key={c.key} className="fi-note" data-c={i}>
                <p className="fi-note-label">{c.label}</p>
                <p className="fi-note-value">{v}<small>/5</small></p>
                <div className="fi-bar"><b style={{ width: `${(v / 5) * 100}%` }} /></div>
                <p className="fi-note-hint">{verdict(v)} · {c.hint}</p>
                {c.key === best.key && <span className="fi-flag fi-flag-good">Point fort</span>}
                {c.key === worst.key && c.key !== best.key && <span className="fi-flag">À améliorer</span>}
              </article>
            );
          })}
        </div>

        <div className="fi-ai">
          <h3>La synthèse en une minute</h3>
          <p>{school.aiSummary}</p>
          <small>Résumé généré par IA à partir des avis vérifiés.</small>
        </div>
      </section>

      {/* ---------- Jam d'avis ---------- */}
      <section id="jam" className="fi-section">
        <h2>Jam d&apos;avis</h2>
        <p className="fi-lead">Des sessions où l&apos;école collecte les avis de ses étudiants sur le campus, puis s&apos;améliore.</p>

        <div className="fi-jam-grid">
          <article className={`fi-next${nextJam ? '' : ' is-empty'}`}>
            <p className="fi-kicker">Prochain jam</p>
            {nextJam ? (
              <>
                <h3>{nextJam.date}</h3>
                <p>{nextJam.time} · {nextJam.place}</p>
                <Link href={`/avis?ecole=${school.id}&jam=1`} className="fi-btn">Participer au jam</Link>
              </>
            ) : (
              <>
                <h3>Aucun jam programmé</h3>
                <p>Cette école n&apos;a pas encore planifié de session de collecte.</p>
              </>
            )}
          </article>

          <div className="fi-jams">
            {jams.length === 0 && <p className="fi-muted">Pas encore de jam réalisé : les premiers résultats arriveront après la première session.</p>}
            {jams.map((j) => {
              const up = j.results.filter((r) => r.after > r.before).length;
              return (
                <article key={j.id} className="fi-jam">
                  <header>
                    <div>
                      <h3>{j.title}</h3>
                      <small>{j.date} · {j.participants} participants</small>
                    </div>
                    <span className="fi-jam-sum">{up}/4 en hausse</span>
                  </header>
                  <ul>
                    {j.results.map((r) => {
                      const d = Math.round((r.after - r.before) * 10) / 10;
                      return (
                        <li key={r.label}>
                          <span>{r.label}</span>
                          <em>{r.before.toFixed(1)} → <b>{r.after.toFixed(1)}</b></em>
                          <i className={d > 0 ? 'is-up' : d < 0 ? 'is-down' : ''}>{d > 0 ? `▲ +${d}` : d < 0 ? `▼ ${d}` : '●  0'}</i>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
            <p className="fi-demo">Jams et résultats : données de démonstration.</p>
          </div>
        </div>
      </section>

      {/* ---------- Avis ---------- */}
      <section id="avis" className="fi-section">
        <div className="fi-section-top">
          <h2>Ce que disent les étudiants</h2>
          <Link href={`/avis?ecole=${school.id}`} className="fi-btn">Donner mon avis</Link>
        </div>
        {reviews.length === 0 ? (
          <p className="fi-muted">Aucun avis détaillé pour le moment. Sois le premier à donner le tien.</p>
        ) : (
          <ReviewsList reviews={reviews} />
        )}
      </section>

      {/* ---------- Événements ---------- */}
      <section id="evenements" className="fi-section">
        <h2>Rencontres &amp; événements</h2>
        <ul className="fi-events">
          {events.map((e, i) => (
            <li key={e.id} className="fi-event" data-c={i}>
              <div className="fi-date"><strong>{e.day}</strong><span>{e.month}</span></div>
              <div>
                <span className="fi-type">{e.type}</span>
                <h3>{e.title}</h3>
                <p>{e.time} · {e.place}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="fi-demo">Événements : données de démonstration.</p>
      </section>

      {/* ---------- Formations ---------- */}
      <section id="formations" className="fi-section">
        <h2>Formations</h2>
        {school.programs && school.programs.length > 0 ? (
          <ul className="fi-progs">
            {school.programs.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <small>{p.reviews} avis</small>
                </div>
                <div className="fi-bar"><b style={{ width: `${(p.score / 5) * 100}%` }} /></div>
                <span className="fi-prog-score">{p.score}</span>
                <span className={`fi-trend fi-trend-${p.trend}`}>{trendLabel[p.trend]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="fi-muted">Le détail des formations de cette école arrive bientôt.</p>
        )}

        <div className="fi-info">
          <div><span>Avis vérifiés via</span><strong>@{school.emailDomain}</strong></div>
          <div><span>Avis certifiés</span><strong>{school.reviewCount}</strong></div>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="fi-btn fi-btn-ghost">Trouver l&apos;école ↗</a>
        </div>
      </section>

      {/* ---------- Appel final ---------- */}
      <section className="fi-final">
        <h2>Tu étudies à {school.name} ?</h2>
        <p>Ton avis aide les futurs étudiants à choisir, et l&apos;école à s&apos;améliorer. 2 minutes, anonyme si tu veux.</p>
        <Link href={`/avis?ecole=${school.id}`} className="fi-btn fi-btn-big">Donner mon avis</Link>
      </section>
    </main>
  );
}