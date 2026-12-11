"use client";
// app/profil/page.tsx
import { useState } from 'react';
import Link from 'next/link';
import { getCurrentStudent } from '../../lib/data';
import './profil.css';

type MyReview = {
  id: string; date: string; comment: string; anon: boolean;
  status: 'published' | 'pending';
  scores: { label: string; value: number }[];
};

// DÉMO : à remplacer par les vrais avis de l'étudiant
const DEMO: MyReview[] = [
  {
    id: 'm1', date: 'Novembre 2026', anon: false, status: 'published',
    comment: 'Très bonne première année, les profs sont tops.',
    scores: [
      { label: 'Cours', value: 5 }, { label: 'Accompagnement', value: 4 },
      { label: 'Ambiance', value: 5 }, { label: 'Employabilité', value: 4 },
    ],
  },
  {
    id: 'm2', date: 'Décembre 2026', anon: true, status: 'pending',
    comment: 'Plus de suivi pendant les stages serait vraiment un plus.',
    scores: [
      { label: 'Cours', value: 4 }, { label: 'Accompagnement', value: 3 },
      { label: 'Ambiance', value: 4 }, { label: 'Employabilité', value: 3 },
    ],
  },
];

const initials = (name: string) =>
  name.split(/[\s'’.-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const avgOf = (r: MyReview) => r.scores.reduce((a, s) => a + s.value, 0) / r.scores.length;

export default function Profil() {
  const student = getCurrentStudent();
  const [reviews, setReviews] = useState<MyReview[]>(DEMO);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [confirm, setConfirm] = useState<string | null>(null);

  const patch = (id: string, p: Partial<MyReview>) =>
    setReviews((l) => l.map((r) => (r.id === id ? { ...r, ...p } : r)));

  const startEdit = (r: MyReview) => { setEditing(r.id); setDraft(r.comment); setConfirm(null); };
  const save = (id: string) => {
    patch(id, { comment: draft.trim() || '—', status: 'pending' }); // une modif repasse en modération
    setEditing(null);
  };
  const remove = (id: string) => { setReviews((l) => l.filter((r) => r.id !== id)); setConfirm(null); };

  const mean = reviews.length ? reviews.reduce((a, r) => a + avgOf(r), 0) / reviews.length : 0;
  const anonCount = reviews.filter((r) => r.anon).length;

  return (
    <main className="pr-root">
      <section className="pr-hero">
        <div className="pr-cover" />
        <div className="pr-head">
          <div className="pr-avatar">{initials(student.name)}</div>
          <div className="pr-id">
            <span className="pr-badge">✓ Profil vérifié</span>
            <h1>Salut {student.name.split(' ')[0]} 👋</h1>
            <p>Étudiant(e) à <strong>{student.schoolName}</strong> · {student.email}</p>
            <div className="pr-actions">
              <Link href="/avis" className="pr-btn">Donner un avis</Link>
              <Link href={`/ecoles/${student.schoolId}`} className="pr-btn pr-btn-ghost">Voir ma fiche école</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pr-stats">
        <article className="pr-stat" data-c="0"><p>Avis donnés</p><strong>{reviews.length}</strong></article>
        <article className="pr-stat" data-c="1"><p>Ma note moyenne</p><strong>{reviews.length ? mean.toFixed(1) : '–'}<small>/5</small></strong></article>
        <article className="pr-stat" data-c="2"><p>En anonyme</p><strong>{anonCount}</strong></article>
      </section>

      <section className="pr-section">
        <h2>Mon historique</h2>
        <p className="pr-lead">Modifie, masque ton nom ou supprime tes avis. Une modification repasse en modération avant publication.</p>

        {reviews.length === 0 ? (
          <div className="pr-empty">
            <p>Tu n&apos;as pas encore donné d&apos;avis.</p>
            <Link href="/avis" className="pr-btn">Donner mon premier avis</Link>
          </div>
        ) : (
          <ul className="pr-list">
            {reviews.map((r) => (
              <li key={r.id} className="pr-card" data-c={r.status === 'published' ? 2 : 1}>
                <header>
                  <div>
                    <strong>{student.schoolName}</strong>
                    <small>{r.date}</small>
                  </div>
                  <div className="pr-tags">
                    <span className={`pr-status pr-status-${r.status}`}>
                      {r.status === 'published' ? '● Publié' : '◐ En modération'}
                    </span>
                    <span className="pr-avg">{avgOf(r).toFixed(1)}<small>/5</small></span>
                  </div>
                </header>

                {editing === r.id ? (
                  <div className="pr-edit">
                    <textarea value={draft} rows={4} maxLength={500} onChange={(e) => setDraft(e.target.value)} />
                    <div className="pr-row">
                      <button className="pr-btn pr-btn-sm" onClick={() => save(r.id)}>Enregistrer</button>
                      <button className="pr-btn pr-btn-sm pr-btn-ghost" onClick={() => setEditing(null)}>Annuler</button>
                    </div>
                  </div>
                ) : (
                  <p className="pr-comment">« {r.comment} »</p>
                )}

                <ul className="pr-scores">
                  {r.scores.map((s) => <li key={s.label}>{s.label} <b>{s.value}</b></li>)}
                </ul>

                <footer>
                  <label className="pr-switch">
                    <input type="checkbox" checked={r.anon} onChange={(e) => patch(r.id, { anon: e.target.checked })} />
                    <i /> Anonyme
                  </label>

                  {confirm === r.id ? (
                    <div className="pr-row pr-confirm">
                      <span>Supprimer cet avis ?</span>
                      <button className="pr-btn pr-btn-sm pr-btn-danger" onClick={() => remove(r.id)}>Oui, supprimer</button>
                      <button className="pr-btn pr-btn-sm pr-btn-ghost" onClick={() => setConfirm(null)}>Non</button>
                    </div>
                  ) : (
                    <div className="pr-row">
                      <Link href={`/ecoles/${student.schoolId}#avis-${r.id}`} className="pr-link">Voir sur la fiche ↗</Link>
                      <button className="pr-btn pr-btn-sm pr-btn-ghost" onClick={() => startEdit(r)}>Modifier</button>
                      <button className="pr-btn pr-btn-sm pr-btn-ghost" onClick={() => setConfirm(r.id)}>Supprimer</button>
                    </div>
                  )}
                </footer>
              </li>
            ))}
          </ul>
        )}
        <p className="pr-demo">Historique : données de démonstration.</p>
      </section>
    </main>
  );
}