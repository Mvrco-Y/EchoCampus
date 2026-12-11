// app/tarifs/page.tsx
import Link from 'next/link';
import './tarifs.css';

export default function Tarifs() {
  return (
    <div className="pricing-container">
      <div className="pricing-header">
        <h1 className="pricing-title">Ne devinez plus, mesurez.</h1>
        <p className="pricing-subtitle">
          EchoCampus transforme le vécu de vos étudiants en indicateurs de performance concrets pour piloter votre établissement.
        </p>
      </div>

      {/* NOUVEAU : Section des KPI (Pour justifier le prix) */}
      <div className="kpi-showcase">
        <h2 className="kpi-showcase-title">Les KPI que vous débloquez</h2>
        <div className="kpi-showcase-grid">
          <div className="kpi-showcase-item">
            <span className="kpi-icon">🎯</span>
            <h3>Sens & Apprentissage</h3>
            <p>Mesurez si vos étudiants perçoivent la valeur de vos cours et le lien avec leur projet pro.</p>
          </div>
          <div className="kpi-showcase-item">
            <span className="kpi-icon">🤝</span>
            <h3>Qualité de l'accompagnement</h3>
            <p>Identifiez les moments de décrochage et évaluez la confiance des étudiants envers l'équipe pédagogique.</p>
          </div>
          <div className="kpi-showcase-item">
            <span className="kpi-icon">🧠</span>
            <h3>Analyse Sémantique (IA)</h3>
            <p>L'IA scanne les commentaires libres pour détecter les alertes (ex: "manque de suivi en stage") avant la crise.</p>
          </div>
          <div className="kpi-showcase-item">
            <span className="kpi-icon">📈</span>
            <h3>Employabilité perçue</h3>
            <p>Comparez le sentiment de préparation au monde professionnel entre vos différentes formations.</p>
          </div>
        </div>
      </div>

      {/* Les cartes de prix */}
      <div className="pricing-grid">
        {/* Découverte */}
        <div className="pricing-card">
          <h2 className="plan-name">Découverte</h2>
          <div className="plan-price">0€<span>/ an</span></div>
          <p className="plan-desc">Pour exister sur la plateforme et être visible par les candidats.</p>
          <ul className="plan-features">
            <li>✓ Fiche publique de l'école</li>
            <li>✓ Badge "Établissement Référencé"</li>
            <li>✓ Collecte de base des avis</li>
            <li className="disabled">✗ Accès aux KPI détaillés</li>
            <li className="disabled">✗ Alertes de l'IA</li>
          </ul>
          <Link href="/login" className="btn-ghost plan-btn">Commencer gratuitement</Link>
        </div>

        {/* Standard */}
        <div className="pricing-card">
          <h2 className="plan-name">Standard</h2>
          <div className="plan-price">2 000€<span>/ an</span></div>
          <p className="plan-desc">Pour les écoles qui veulent comprendre leurs données globales.</p>
          <ul className="plan-features">
            <li>✓ Tout le plan Découverte</li>
            <li>✓ Accès au Dashboard KPI basique</li>
            <li>✓ Analyse des 4 grands critères</li>
            <li>✓ Suivi des retours par formation</li>
            <li className="disabled">✗ Alertes prédictives</li>
          </ul>
          <Link href="/login" className="btn-primary plan-btn">Choisir Standard</Link>
        </div>

        {/* Pro */}
        <div className="pricing-card premium-card">
          <div className="popular-badge">Recommandé</div>
          <h2 className="plan-name">Pro / Premium</h2>
          <div className="plan-price">2 700€<span>/ an</span></div>
          <p className="plan-desc">La solution complète pour piloter la qualité et prouver votre sérieux.</p>
          <ul className="plan-features">
            <li>✓ Tout le plan Standard</li>
            <li>✓ <strong>Tous les KPI détaillés</strong></li>
            <li>✓ Alertes de l'IA en temps réel</li>
            <li>✓ Organisation de "Jam d'avis" sur campus</li>
            <li>✓ Badge "Partenaire Certifié"</li>
          </ul>
          <Link href="/login" className="btn-primary plan-btn premium-btn">Passer au Premium</Link>
        </div>
      </div>
    </div>
  );
}