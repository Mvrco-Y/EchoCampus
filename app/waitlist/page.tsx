// app/waitlist/page.tsx
"use client";

import { useState } from 'react';
import './waitlist.css';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://formspree.io/f/xjyrygoz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError("Une erreur est survenue. Merci de réessayer.");
      }
    } catch (err) {
      setError("Erreur réseau. Vérifie ta connexion internet.");
    } finally {
      setIsSubmitting(false);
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
                disabled={isSubmitting}
              />
              <button type="submit" className="lp-btn" disabled={isSubmitting}>
                {isSubmitting ? "Envoi en cours..." : "Je rejoins la bêta"}
              </button>
            </form>
          ) : (
            <div className="lp-success">
              ✓ Merci ! Votre adresse a bien été enregistrée. Nous vous recontacterons très vite.
            </div>
          )}
          
          {error && <p style={{ color: 'red', marginTop: '1rem', fontSize: '0.9rem' }}>{error}</p>}
          
          <p className="lp-note">🔒 Aucun spam. Vos données sont protégées.</p>
          
          {/* Preuve sociale */}
          <div className="lp-social-proof">
            <p>Rejoint par des responsables pédagogiques de :</p>
            <div className="lp-logos">
              <span>🏫 Sup'Rennes</span>
              <span>💻 ISG Tech</span>
              <span>🎨 EDB</span>
            </div>
          </div>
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

      {/* --- SECTION 2 : LA PROMESSE --- */}
      <section className="lp-promise">
        <h2>Pourquoi EchoCampus ?</h2>
        <p className="lp-promise-text">
          Parce qu'un diplôme ne vaut que par la qualité de l'enseignement qui l'a délivré. 
          Nous aidons les établissements sérieux à prouver leur valeur et les étudiants à faire le bon choix.
        </p>
      </section>

      {/* --- SECTION 3 : LES 3 PILIERS --- */}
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