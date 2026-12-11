"use client";
// app/avis/page.tsx
import { useState } from 'react';
import Link from 'next/link';
import { getCurrentStudent } from '../../lib/data';
import { questionnaireQuestions as QUESTIONS, type Question } from '../../lib/questions';
import './avis.css';

const TONE: Record<Question['category'], number> = { Cours: 0, Accompagnement: 1, Ambiance: 2, 'Employabilité': 3 };
const OPTIONS = [
  { value: '1', label: "Pas du tout d'accord", emoji: '😠' },
  { value: '2', label: "Plutôt pas d'accord", emoji: '🙁' },
  { value: '3', label: 'Neutre', emoji: '😐' },
  { value: '4', label: "Plutôt d'accord", emoji: '🙂' },
  { value: '5', label: "Tout à fait d'accord", emoji: '🤩' },
];
const MAX = 500;
const N = QUESTIONS.length;

export default function Avis() {
  const student = getCurrentStudent();
  // step : -1 = accueil, 0..N-1 = questions, N = récap, N+1 = merci
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [anon, setAnon] = useState(true);

  const q = step >= 0 && step < N ? QUESTIONS[step] : null;
  const tone = q ? TONE[q.category] : 0;

  const pick = (value: string) => {
    if (!q) return;
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setTimeout(() => setStep((s) => s + 1), 280);
  };

  const recap = (['Cours', 'Accompagnement', 'Ambiance'] as const).map((cat) => {
    const vals = QUESTIONS.filter((x) => x.category === cat && x.type === 'likert')
      .map((x) => Number(answers[x.id])).filter(Boolean);
    return { cat, avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0 };
  });
  const freeText = QUESTIONS.filter((x) => x.type === 'text').map((x) => answers[x.id]).find(Boolean);

  const submit = () => {
    // TODO : brancher submitReview() quand il existera dans lib/data.ts
    setStep(N + 1);
  };

  return (
    <main className="av-root" data-tone={tone}>
      <div className="av-wrap">
        <Link href="/profil" className="av-back">← Mon profil</Link>

        {step === -1 && (
          <section className="av-card av-intro">
            <div className="av-icon">✨</div>
            <span className="av-badge">{N} questions · 2 minutes</span>
            <h1>Ton avis sur {student.schoolName}</h1>
            <p>Il aide les futurs étudiants à choisir, et ton école à progresser.</p>
            <label className="av-anon">
              <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
              <i />
              <span>
                <strong>{anon ? 'Avis anonyme' : 'Avis avec mon prénom'}</strong>
                <small>{anon ? 'Ton nom ne sera jamais affiché.' : 'Ton prénom apparaîtra sur la fiche.'}</small>
              </span>
            </label>
            <button className="av-btn av-btn-big" onClick={() => setStep(0)}>Commencer →</button>
          </section>
        )}

        {q && (
          <section className="av-card av-q" key={q.id}>
            <div className="av-progress" aria-label={`Question ${step + 1} sur ${N}`}>
              {QUESTIONS.map((x, i) => (
                <span key={x.id} className={i < step ? 'is-done' : i === step ? 'is-now' : ''} />
              ))}
            </div>
            <div className="av-meta">
              <span className="av-cat">{q.category}</span>
              <small>{step + 1} / {N}</small>
            </div>
            <h2>{q.label}</h2>

            {q.type === 'likert' ? (
              <div className="av-likert">
                {OPTIONS.map((o) => (
                  <button
                    key={o.value} type="button"
                    className={`av-opt${answers[q.id] === o.value ? ' is-on' : ''}`}
                    aria-pressed={answers[q.id] === o.value}
                    onClick={() => pick(o.value)}
                  >
                    <span className="av-emoji">{o.emoji}</span>
                    <b>{o.value}</b>
                    <span className="av-opt-label">{o.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="av-free">
                <textarea
                  rows={6} maxLength={MAX} placeholder="Écris librement, personne ne te jugera…"
                  value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                />
                <div className="av-free-foot">
                  <small>{(answers[q.id] ?? '').length}/{MAX}</small>
                  <div className="av-row">
                    <button className="av-btn av-btn-ghost" onClick={() => setStep(N)}>Passer</button>
                    <button className="av-btn" onClick={() => setStep(N)}>Continuer →</button>
                  </div>
                </div>
              </div>
            )}

            {step > 0 && <button className="av-prev" onClick={() => setStep(step - 1)}>← Question précédente</button>}
          </section>
        )}

        {step === N && (
          <section className="av-card av-recap">
            <span className="av-badge">Dernière étape</span>
            <h2>On vérifie ensemble ?</h2>
            <ul className="av-bars">
              {recap.map((r, i) => (
                <li key={r.cat} data-c={i}>
                  <span>{r.cat}</span>
                  <div className="av-bar"><b style={{ width: `${(r.avg / 5) * 100}%` }} /></div>
                  <em>{r.avg ? r.avg.toFixed(1) : '–'}</em>
                </li>
              ))}
            </ul>
            {freeText && <blockquote>« {freeText} »</blockquote>}
            <label className="av-anon">
              <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
              <i />
              <span><strong>{anon ? 'Avis anonyme' : 'Avis avec mon prénom'}</strong></span>
            </label>
            <div className="av-row">
              <button className="av-btn av-btn-ghost" onClick={() => setStep(N - 1)}>← Modifier</button>
              <button className="av-btn av-btn-big" onClick={submit}>Envoyer mon avis</button>
            </div>
          </section>
        )}

        {step === N + 1 && (
          <section className="av-card av-done">
            <div className="av-confetti" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} style={{
                  ['--x' as string]: `${(i * 37) % 100}%`,
                  ['--d' as string]: `${(i % 7) * 0.12}s`,
                  ['--c' as string]: ['#f2873f', '#9fd0ee', '#a8d5b5', '#cdb6ef', '#f5a79b'][i % 5],
                } as React.CSSProperties} />
              ))}
            </div>
            <div className="av-icon">🎉</div>
            <h2>Merci {student.name.split(' ')[0]} !</h2>
            <p>Ton avis est en cours de modération. Tu pourras le modifier ou le supprimer depuis ton profil.</p>
            <div className="av-row av-center">
              <Link href="/profil" className="av-btn">Voir mon profil</Link>
              <Link href={`/ecoles/${student.schoolId}`} className="av-btn av-btn-ghost">Voir la fiche école</Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}