// app/dashboard/page.tsx
"use client";

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSchool } from '../../lib/data';
import './dashboard.css';

export default function Dashboard() {
  const router = useRouter();
  const school = getSchool("sup-rennes"); // On simule l'école connectée

  if (!school) return <div style={{ padding: '2rem' }}>Erreur de chargement.</div>;

  // Calcul du pourcentage pour le graphique en anneau de la note globale
  const globalPercentage = (school.globalScore / 5) * 100;

  return (
    <div className="dash-container">
      
      {/* 1. En-tête avec Profil et Déconnexion */}
      <div className="dash-header">
        <div className="profile-section">
          <div className="avatar-large">{school.logo}</div>
          <div>
            <h1 className="dash-title">{school.name}</h1>
            <p className="dash-subtitle">
              Espace École • <span className="badge-certified">✓ Certifié Véra</span>
            </p>
          </div>
        </div>
        <button 
          onClick={() => router.push('/')} 
          className="btn-ghost" 
          style={{ border: '1px solid var(--line)', padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          Déconnexion
        </button>
      </div>

      {/* 2. Alerte IA */}
      <div className="dash-alert">
        <div className="alert-icon">⚠️</div>
        <div className="alert-content">
          <strong>Alerte de l'IA :</strong> Baisse de satisfaction sur l'accompagnement (-0.4 pts ce mois-ci). 
          Thème récurrent : "Manque de suivi en stage".
        </div>
      </div>

      {/* 3. Les Graphiques (Nouveau !) */}
      <div className="dash-charts-grid">
        
        {/* Graphique en Anneau (Note globale) */}
        <div className="chart-card">
          <h3>Note globale</h3>
          <div className="donut-chart" style={{ 
            background: `conic-gradient(var(--accent) ${globalPercentage}%, var(--line) ${globalPercentage}%)` 
          }}>
            <div className="donut-inner">
              <span className="donut-value">{school.globalScore}</span>
              <span className="donut-max">/5</span>
            </div>
          </div>
          <p className="chart-desc">Sur {school.reviewCount} avis vérifiés</p>
        </div>

        {/* Graphique en Barres (4 critères) */}
        <div className="chart-card bars-card">
          <h3>Détail par critère</h3>
          <div className="bar-chart-container">
            <div className="bar-group">
              <div className="bar-bg-vert"><div className="bar-fill-vert" style={{ height: `${(school.scores.courses / 5) * 100}%` }}></div></div>
              <span>Cours</span>
              <strong>{school.scores.courses}</strong>
            </div>
            <div className="bar-group">
              <div className="bar-bg-vert"><div className="bar-fill-vert" style={{ height: `${(school.scores.support / 5) * 100}%`, background: '#f59e0b' }}></div></div>
              <span>Accomp.</span>
              <strong>{school.scores.support}</strong>
            </div>
            <div className="bar-group">
              <div className="bar-bg-vert"><div className="bar-fill-vert" style={{ height: `${(school.scores.atmosphere / 5) * 100}%` }}></div></div>
              <span>Ambiance</span>
              <strong>{school.scores.atmosphere}</strong>
            </div>
            <div className="bar-group">
              <div className="bar-bg-vert"><div className="bar-fill-vert" style={{ height: `${(school.scores.employability / 5) * 100}%` }}></div></div>
              <span>Employ.</span>
              <strong>{school.scores.employability}</strong>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Synthèse IA et Avis */}
      <div className="dash-ai-summary">
        <h2>🤖 Synthèse globale de l'IA</h2>
        <p>{school.aiSummary}</p>
      </div>

      <div className="dash-recent-reviews">
        <h2>Derniers avis vérifiés reçus</h2>
        <div className="dash-review-list">
          {school.recentReviews.map((review) => (
            <div key={review.id} className="dash-review-item">
              <div className="dash-review-meta">
                <strong>{review.author}</strong>
                <span>{review.date}</span>
              </div>
              <p>"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dash-footer">
        <Link href={`/ecoles/${school.id}`} className="btn-ghost">Voir ma fiche publique</Link>
      </div>
    </div>
  );
}