// app/login/page.tsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true); // true = Connexion, false = Inscription
  const [role, setRole] = useState<'student' | 'school'>('student');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation d'un délai réseau
    setTimeout(() => {
      if (role === 'school') {
        router.push('/dashboard');
      } else {
        router.push('/avis');
      }
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        {/* En-tête avec bascule Connexion/Inscription */}
        <div className="auth-header">
          <h1>{isLogin ? "Bon retour parmi nous" : "Créer un compte"}</h1>
          <p>
            {isLogin ? "Connectez-vous pour accéder à votre espace." : "Rejoignez la plateforme EchoCampus."}
          </p>
        </div>

        {/* Sélecteur de rôle */}
        <div className="role-selector">
          <button 
            className={`role-btn ${role === 'student' ? 'active' : ''}`}
            onClick={() => setRole('student')}
            type="button"
          >
            🎓 Étudiant
          </button>
          <button 
            className={`role-btn ${role === 'school' ? 'active' : ''}`}
            onClick={() => setRole('school')}
            type="button"
          >
            🏫 École
          </button>
        </div>

        {/* Formulaire */}
        <form className="auth-form" onSubmit={handleSubmit}>
          
          {!isLogin && (
            <div className="form-group">
              <label>{role === 'school' ? "Nom de l'établissement" : "Nom complet"}</label>
              <input 
                type="text" 
                placeholder={role === 'school' ? "Ex: Sup'Rennes Business School" : "Ex: Marie Dupont"} 
                required 
                className="auth-input"
              />
            </div>
          )}

          <div className="form-group">
            <label>Adresse email</label>
            <input 
              type="email" 
              placeholder={role === 'school' ? "contact@ecole.fr" : "prenom.nom@ecole.fr"} 
              required 
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required 
              className="auth-input"
            />
          </div>

          {isLogin && (
            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" /> Se souvenir de moi
              </label>
              <a href="#" className="forgot-password">Mot de passe oublié ?</a>
            </div>
          )}

          <button type="submit" className="auth-submit" disabled={isLoading}>
            {isLoading ? "Chargement..." : (isLogin ? "Se connecter" : "S'inscrire")}
          </button>
        </form>

        {/* Bascule Connexion / Inscription */}
        <div className="auth-toggle">
          {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}
          <button onClick={() => setIsLogin(!isLogin)} className="toggle-btn">
            {isLogin ? "S'inscrire" : "Se connecter"}
          </button>
        </div>

        <div className="auth-demo-hint">
          💡 <strong>Mode Démo :</strong> Entrez n'importe quel email/mot de passe pour tester le parcours.
        </div>

      </div>
    </div>
  );
}