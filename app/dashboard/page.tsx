// app/dashboard/page.tsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSchool } from '../../lib/data';
import './dashboard.css';

export default function Dashboard() {
  const router = useRouter();
  const school = getSchool("sup-rennes");
  const [selectedProgram, setSelectedProgram] = useState("all");

  if (!school) return <div style={{ padding: '2rem' }}>Erreur de chargement.</div>;

  const globalPercentage = (school.globalScore / 5) * 100;
  
  // Simulation du filtrage des avis par formation
  // (Pour l'instant on ne filtre pas vraiment les avis, on change juste l'affichage des stats)
  const currentScore = selectedProgram === "all" 
    ? school.globalScore 
    : school.programs?.find(p => p.id === selectedProgram)?.score || school.globalScore;

  return (
    <div className="dash-container">
      
      {/* 1. En-tête avec Profil et Déconnexion */}
      <div className="dash-header">
        <div className="profile-section">
          <div className="avatar-large">{school.logo}</div>
          <div>
            <h1 className="dash-title">{school.name}</h1>
            <p className="dash-subtitle">
              Espace École Pro • <span className="badge-certified">✓ Partenaire Certifié</span>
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
          <strong>Alerte de l'IA :</strong> Baisse de satisfaction sur le <strong>Bachelor 3 Marketing</strong> (-0.4 pts). 
          Thème détecté dans les verbatims : "Manque de suivi en stage".
        </div>
      </div>

      {/* 3. Filtre par formation (Nouveau) */}
      <div className="dash-filters">
        <label>Analyser les données pour :</label>
        <select 
          className="program-select"
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
        >
          <option value="all">Toutes les formations (Vue globale)</option>
          {school.programs?.map(prog => (
            <option key={prog.id} value={prog.id}>{prog.name}</option>
          ))}
        </select>
        <Link href="/dashboard/jam" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
          Lancer un Jam d'avis
        </Link>
      </div>

      {/* 4. Les Graphiques */}
      <div className="dash-charts-grid">
        
        {/* Graphique en Anneau (Note globale ou de la formation) */}
        <div className="chart-card">
          <h3>Score de satisfaction</h3>
          <div className="donut-chart" style={{ 
            background: `conic-gradient(var(--accent) ${(currentScore / 5) * 100}%, var(--line) ${(currentScore / 5) * 100}%)` 
          }}>
            <div className="donut-inner">
              <span className="donut-value">{currentScore}</span>
              <span className="donut-max">/5</span>
            </div>
          </div>
          <p className="chart-desc">
            {selectedProgram === "all" ? `Sur ${school.reviewCount} avis vérifiés` : `Basé sur les avis de cette formation`}
          </p>
        </div>

        {/* Graphique en Barres (4 critères de base) */}
        <div className="chart-card bars-card">
          <h3>Détail par critère global</h3>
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

      {/* 5. NOUVEAU : Tableau des formations */}
      <div className="dash-programs-section">
        <h2>Performance par formation</h2>
        <div className="programs-table">
          <div className="table-header">
            <span>Formation</span>
            <span>Avis</span>
            <span>Score</span>
            <span>Tendance</span>
          </div>
          {school.programs?.map(prog => (
            <div key={prog.id} className="table-row">
              <span className="prog-name">{prog.name}</span>
              <span className="prog-reviews">{prog.reviews} avis</span>
              <span className="prog-score">{prog.score}/5</span>
              <span className={`prog-trend ${prog.trend}`}>
                {prog.trend === 'up' ? '↑ En hausse' : prog.trend === 'down' ? '↓ En baisse' : '= Stable'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Synthèse IA */}
      <div className="dash-ai-summary">
        <h2>🤖 Recommandations de l'IA</h2>
        <p>{school.aiSummary}</p>
      </div>

    </div>
  );
}