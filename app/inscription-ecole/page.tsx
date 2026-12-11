// app/inscription-ecole/page.tsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './inscription.css';

export default function InscriptionEcole() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleFinish = () => {
    // Simulation de la création du compte et du paiement
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        
        {/* Barre de progression */}
        <div className="onboarding-progress">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Établissement</div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Offre</div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Paiement</div>
        </div>

        {/* ÉTAPE 1 : Informations École */}
        {step === 1 && (
          <div className="onboarding-step">
            <h2>Bienvenue sur EchoCampus Pro</h2>
            <p>Commençons par les informations de votre établissement.</p>
            <form onSubmit={(e) => { e.preventDefault(); nextStep(); }} className="onboarding-form">
              <div className="form-group">
                <label>Nom de l'école</label>
                <input type="text" placeholder="Ex: Sup'Rennes Business School" required />
              </div>
              <div className="form-group">
                <label>Email professionnel</label>
                <input type="email" placeholder="direction@ecole.fr" required />
              </div>
              <div className="form-group">
                <label>Nombre d'étudiants (approx.)</label>
                <input type="number" placeholder="Ex: 450" required />
              </div>
              <button type="submit" className="btn-primary onboarding-btn">Continuer</button>
            </form>
          </div>
        )}

        {/* ÉTAPE 2 : Choix de l'offre */}
        {step === 2 && (
          <div className="onboarding-step">
            <h2>Choisissez votre formule</h2>
            <p>Vous pourrez changer d'offre à tout moment.</p>
            <div className="plans-grid">
              <div 
                className={`plan-card ${selectedPlan === 'standard' ? 'selected' : ''}`}
                onClick={() => setSelectedPlan('standard')}
              >
                <h3>Standard</h3>
                <p className="price">2 000€ / an</p>
                <ul>
                  <li>✓ Dashboard KPI basique</li>
                  <li>✓ Suivi par formation</li>
                </ul>
              </div>
              <div 
                className={`plan-card ${selectedPlan === 'pro' ? 'selected' : ''}`}
                onClick={() => setSelectedPlan('pro')}
              >
                <div className="badge">Recommandé</div>
                <h3>Pro</h3>
                <p className="price">2 700€ / an</p>
                <ul>
                  <li>✓ Alertes IA en temps réel</li>
                  <li>✓ Jam d'avis sur campus</li>
                  <li>✓ Badge Partenaire Certifié</li>
                </ul>
              </div>
            </div>
            <div className="onboarding-actions">
              <button onClick={prevStep} className="btn-ghost">Retour</button>
              <button 
                onClick={nextStep} 
                className="btn-primary" 
                disabled={!selectedPlan}
              >
                Continuer avec {selectedPlan === 'pro' ? 'Pro' : 'Standard'}
              </button>
            </div>
          </div>
        )}

        {/* ÉTAPE 3 : Paiement simulé */}
        {step === 3 && (
          <div className="onboarding-step">
            <h2>Finaliser l'abonnement</h2>
            <p>Simulation de paiement sécurisé.</p>
            <div className="payment-summary">
              <div>
                <span>Abonnement {selectedPlan === 'pro' ? 'Pro' : 'Standard'}</span>
                <strong>{selectedPlan === 'pro' ? '2 700' : '2 000'} € / an</strong>
              </div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleFinish(); }} className="onboarding-form">
              <div className="form-group">
                <label>Numéro de carte</label>
                <input type="text" placeholder="4242 4242 4242 4242" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiration</label>
                  <input type="text" placeholder="MM/YY" required />
                </div>
                <div className="form-group">
                  <label>CVC</label>
                  <input type="text" placeholder="123" required />
                </div>
              </div>
              <button type="submit" className="btn-primary onboarding-btn" style={{ background: 'var(--accent)' }}>
                Payer et accéder au Dashboard
              </button>
            </form>
            <button onClick={prevStep} className="btn-ghost" style={{ marginTop: '1rem', width: '100%' }}>Retour</button>
          </div>
        )}

      </div>
    </div>
  );
}