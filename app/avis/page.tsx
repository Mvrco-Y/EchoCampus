// app/avis/page.tsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { getCurrentStudent, getSchool } from '../../lib/data';
import './avis.css';

export default function EspaceEtudiant() {
  const student = getCurrentStudent();
  const school = getSchool(student.schoolId);
  
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="student-container">
      
      {/* 1. Profil de l'étudiant */}
      <div className="student-header">
        <div className="student-profile">
          <div className="avatar-large">🎓</div>
          <div>
            <h1 className="dash-title">Bonjour, {student.name}</h1>
            <p className="dash-subtitle">
              Étudiant(e) à <strong>{student.schoolName}</strong> • <span className="badge-certified">✓ Profil Vérifié</span>
            </p>
          </div>
        </div>
        <Link href="/ecoles" className="btn-ghost" style={{ border: '1px solid var(--line)', padding: '0.5rem 1rem' }}>
          Voir l'annuaire
        </Link>
      </div>

      <div className="student-grid">
        
        {/* Colonne de gauche : Mon historique */}
        <div className="student-history">
          <h2>Mon historique</h2>
          <div className="history-card">
            <div className="history-meta">
              <strong>{student.schoolName}</strong>
              <span>Novembre 2026</span>
            </div>
            <p>"Très bonne première année, les profs sont tops."</p>
            <div className="history-stars">★★★★★</div>
          </div>
          <div className="history-card">
            <div className="history-meta">
              <strong>{student.schoolName}</strong>
              <span>Février 2026</span>
            </div>
            <p>"L'ambiance est super, mais il faudrait plus de suivi pour les stages."</p>
            <div className="history-stars">★★★★☆</div>
          </div>
        </div>

        {/* Colonne de droite : Le formulaire d'avis */}
        <div className="student-action-area">
          {!showForm && !submitted && (
            <div className="cta-box">
              <h2>Partagez votre expérience</h2>
              <p>Aidez les futurs étudiants et aidez votre école à s'améliorer.</p>
              <button className="btn-primary" onClick={() => setShowForm(true)}>
                Donner un nouvel avis
              </button>
            </div>
          )}

          {showForm && !submitted && (
            <form className="avis-form" onSubmit={handleSubmit}>
              <h2>Nouvel avis sur {student.schoolName}</h2>
              
              <div className="avis-criteria">
                <div className="criteria-item">
                  <label>Qualité des cours</label>
                  <input type="range" min="1" max="5" defaultValue="3" />
                </div>
                <div className="criteria-item">
                  <label>Accompagnement</label>
                  <input type="range" min="1" max="5" defaultValue="3" />
                </div>
                <div className="criteria-item">
                  <label>Ambiance</label>
                  <input type="range" min="1" max="5" defaultValue="3" />
                </div>
                <div className="criteria-item">
                  <label>Employabilité</label>
                  <input type="range" min="1" max="5" defaultValue="3" />
                </div>
              </div>

              <textarea 
                placeholder="Partagez votre expérience..."
                className="avis-textarea"
                rows={4}
                required
              ></textarea>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Envoyer</button>
                <button type="button" className="btn-ghost" style={{ border: '1px solid var(--line)' }} onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          )}

          {submitted && (
            <div className="success-message">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h2>Merci pour votre avis !</h2>
              <p>Il a été transmis à l'IA pour analyse et sera publié après vérification.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}