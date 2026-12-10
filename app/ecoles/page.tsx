// app/ecoles/page.tsx
"use client"; // <-- On ajoute ceci car on utilise useState

import { useState } from 'react';
import Link from 'next/link';
import { getSchools } from '../../lib/data';
import './ecoles.css';

export default function Ecoles() {
  const schools = getSchools();
  const [searchTerm, setSearchTerm] = useState('');

  // On filtre les écoles en fonction de ce que l'utilisateur tape
  const filteredSchools = schools.filter((school) =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ecoles-container">
      <div className="ecoles-header">
        <h1 className="ecoles-title">Annuaire des écoles</h1>
        <p className="ecoles-subtitle">
          Découvrez les retours vérifiés des étudiants sur les établissements.
        </p>
        
        {/* La barre de recherche */}
        <input 
          type="text" 
          placeholder="Rechercher une école (ex: Sup'Rennes, ISG...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="ecoles-grid">
        {filteredSchools.length > 0 ? (
          filteredSchools.map((school) => (
            <Link href={`/ecoles/${school.id}`} key={school.id} className="school-card">
              <div className="school-card-header">
                <span className="school-logo">{school.logo}</span>
                <h2 className="school-name">{school.name}</h2>
              </div>
              
              <div className="school-score-global">
                <span className="score-number">{school.globalScore}</span>
                <span className="score-label">/ 5</span>
              </div>

              <div className="school-scores-mini">
                <div className="mini-score"><span>Cours</span> <strong>{school.scores.courses}</strong></div>
                <div className="mini-score"><span>Accomp.</span> <strong>{school.scores.support}</strong></div>
                <div className="mini-score"><span>Ambiance</span> <strong>{school.scores.atmosphere}</strong></div>
                <div className="mini-score"><span>Employ.</span> <strong>{school.scores.employability}</strong></div>
              </div>

              <div className="school-card-footer">
                <span className="review-count">{school.reviewCount} avis vérifiés</span>
                <span className="card-link">Voir la fiche →</span>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-results">Aucune école ne correspond à votre recherche.</p>
        )}
      </div>
    </div>
  );
}