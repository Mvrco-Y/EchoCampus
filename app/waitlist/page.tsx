// app/waitlist/page.tsx
"use client";

import { useState } from 'react';
import './waitlist.css';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="lp-wrapper">
      {/* --- SECTION 1 : LE HERO (Capture d'email) --- */}
      <section className="lp-hero">
        <div className="lp-hero-content">
          <span className="lp-badge">Bêta privée - Accès anticipé</span>
          <h1 className="lp-title">
            Choisissez votre école sur des faits, pas sur des promesses.
          </h1>
          <p className="lp-subtitle">
            EchoCampus est la première plateforme qui collecte et certifie le vécu des étudiants. 
            Inscrivez-vous pour découvrir la plateforme en avant-première.
          </p>

          {!submitted ? (
            <form className="lp-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Entrez votre adresse email" 
                className="lp-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="lp-btn">Je rejoins la bêta</button>
            </form>
          ) : (
            <div className="lp-success">
              ✓ Merci ! Vous êtes sur la liste. Nous vous recontacterons très vite.
            </div>
          )}
          <p className="lp-note">🔒 Aucun spam. Vos données sont protégées.</p>
        </div>
        
        {/* Illustration / Image de droite */}
        <div className="lp-hero-visual">
          <div className="lp-mockup">
            <div className="lp-mockup-header">Tableau de bord École</div>
            <div className="lp-mockup-bar" style={{ width: '80%' }}></div>
            <div className="lp-mockup-bar" style={{ width: '60%' }}></div>
            <div className="lp-mockup-bar" style={{ width: '90%' }}></div>
            <div className="lp-mockup-highlight">Score d'accompagnement : 3.8/5</div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2 : LA PROMESSE (Le bloc au milieu de ton dessin) --- */}
      <section className="lp-promise">
        <h2>Pourquoi EchoCampus ?</h2>
        <p className="lp-promise-text">
          Parce qu'un diplôme ne vaut que par la qualité de l'enseignement qui l'a délivré. 
          Nous aidons les établissements sérieux à prouver leur valeur et les étudiants à faire le bon choix.
        </p>
      </section>

      {/* --- SECTION 3 : LES 3 PILIERS (Le bas de ton dessin) --- */}
      <section className="lp-features">
        <div className="lp-feature-card">
          <div className="lp-feature-icon">🎓</div>
          <h3>Valorise ton diplôme</h3>
          <p>Un diplôme issu d'une école transparente est plus crédible aux yeux des recruteurs.</p>
        </div>
        <div className="lp-feature-card">
          <div className="lp-feature-icon">📈</div>
          <h3>Obtiens ton diplôme</h3>
          <p>Bénéficie d'un accompagnement de qualité, identifié grâce aux retours des étudiants.</p>
        </div>
        <div className="lp-feature-card">
          <div className="lp-feature-icon">🏫</div>
          <h3>Valorise ton école</h3>
          <p>Aide ton établissement à s'améliorer continuellement grâce à des données certifiées.</p>
        </div>
      </section>

      {/* --- SECTION 4 : CTA FINAL --- */}
      <section className="lp-final-cta">
        <h2>Prêt à faire partie du changement ?</h2>
        <button className="lp-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Je suis intéressé(e)
        </button>
      </section>
    </div>
  );
}