// app/dashboard/jam/page.tsx
"use client";

import Link from 'next/link';
import './jam.css';

export default function JamAvis() {
  return (
    <div className="jam-container">
      <div className="jam-header">
        <Link href="/dashboard" className="back-link">← Retour au dashboard</Link>
        <h1>Campagne "Jam d'avis"</h1>
        <p>Lancez une session de collecte sur votre campus avec des tablettes ou via QR Code.</p>
      </div>

      <div className="jam-grid">
        {/* Bloc de génération */}
        <div className="jam-card">
          <h2>1. Configurer la session</h2>
          <div className="form-group">
            <label>Nom de la session</label>
            <input type="text" placeholder="Ex: Collecte Janvier - Bachelor 3" className="jam-input" />
          </div>
          <div className="form-group">
            <label>Durée de validité du lien</label>
            <select className="jam-input">
              <option>1 jour</option>
              <option>3 jours</option>
              <option>1 semaine</option>
            </select>
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Générer le lien de collecte
          </button>
        </div>

        {/* Bloc de partage (Simulation) */}
        <div className="jam-card qr-card">
          <h2>2. Partager</h2>
          <p className="qr-desc">Faites scanner ce QR Code aux étudiants ou partagez le lien.</p>
          <div className="qr-placeholder">
            {/* On simule un QR Code avec une image ou un motif */}
            <div className="qr-square">
              <div className="qr-inner">SCAN ME</div>
            </div>
          </div>
          <div className="link-box">
            <input type="text" readOnly value="https://echocampus.fr/jam/suprennes-janv" className="jam-input" />
            <button className="btn-ghost">Copier</button>
          </div>
        </div>
      </div>

      <div className="jam-info-banner">
        <strong>💡 Le saviez-vous ?</strong> Lors de notre campagne pilote à Sup'Rennes, nous avons collecté <strong>124 avis vérifiés en 2 heures</strong> grâce à cette méthode.
      </div>
    </div>
  );
}