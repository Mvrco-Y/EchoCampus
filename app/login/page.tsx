// app/login/page.tsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'student' | 'school'>('student');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      if (role === 'school') {
        router.push('/dashboard'); // Si l'école se connecte, elle va sur son dashboard
      } else {
        router.push('/avis'); // Si l'étudiant se connecte, il va sur son espace
      }
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        <div className="auth-header">
          <h1>Bon retour parmi nous</h1>
          <p>Connectez-vous pour accéder à votre espace.</p>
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

        {/* Formulaire de CONNEXION uniquement */}
        <form className="auth-form" onSubmit={handleSubmit}>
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

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" /> Se souvenir de moi
            </label>
            <a href="#" className="forgot-password">Mot de passe oublié ?</a>
          </div>

          <button type="submit" className="auth-submit" disabled={isLoading}>
            {isLoading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        {/* Redirection claire vers l'inscription */}
        <div className="auth-toggle">
          Pas encore de compte ?
          {role === 'school' ? (
            <Link href="/inscription-ecole" className="toggle-btn">
              Inscrire mon école
            </Link>
          ) : (
            <Link href="/avis" className="toggle-btn">
              Créer mon compte étudiant
            </Link>
          )}
        </div>

        <div className="auth-demo-hint">
          💡 <strong>Mode Démo :</strong> Entrez n'importe quel email/mot de passe pour vous connecter.
        </div>

      </div>
    </div>
  );
}