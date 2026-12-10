// app/login/page.tsx
import Link from 'next/link';
import './login.css';

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-header">
        <h1 className="login-title">Bienvenue sur Véra</h1>
        <p className="login-subtitle">Choisissez votre espace pour continuer</p>
      </div>

      <div className="login-cards">
        {/* Carte Étudiant */}
        <div className="login-card">
          <div className="login-icon">🎓</div>
          <h2>Espace Étudiant</h2>
          <p>Donnez votre avis sur votre école de façon anonyme et vérifiée.</p>
          <Link href="/avis" className="btn-primary">
            Je suis étudiant
          </Link>
        </div>

        {/* Carte École */}
        <div className="login-card">
          <div className="login-icon">🏫</div>
          <h2>Espace École</h2>
          <p>Accédez à vos KPI, analysez les retours et améliorez votre établissement.</p>
          <Link href="/dashboard" className="btn-primary">
            Je suis une école
          </Link>
        </div>
      </div>
    </div>
  );
}