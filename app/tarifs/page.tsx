// app/tarifs/page.tsx
import Link from 'next/link';
import './tarifs.css';

export default function Tarifs() {
  return (
    <div className="pricing-container">
      
      {/* En-tête */}
      <div className="pricing-header">
        <div className="pricing-badge-top">Offres Écoles</div>
        <h1 className="pricing-title">
          Ne devinez plus, <br />
          <span className="highlight-text">mesurez.</span>
        </h1>
        <p className="pricing-subtitle">
          EchoCampus transforme le vécu de vos étudiants en indicateurs de performance concrets pour piloter votre établissement.
        </p>
      </div>

      {/* Les cartes de prix */}
      <div className="pricing-grid">
        {/* Découverte */}
        <div className="pricing-card">
          <div className="plan-badge">Découverte</div>
          <div className="plan-price">0€<span>/ an</span></div>
          <p className="plan-desc">Pour exister sur la plateforme et être visible par les candidats.</p>
          <ul className="plan-features">
            <li className="feature-yes">✓ Fiche publique de l'école</li>
            <li className="feature-yes">✓ Badge "Établissement Référencé"</li>
            <li className="feature-yes">✓ Collecte de base des avis</li>
            <li className="feature-no">✗ Accès aux KPI détaillés</li>
            <li className="feature-no">✗ Alertes de l'IA</li>
          </ul>
          <Link href="/login" className="btn-pricing btn-ghost-pricing">Commencer gratuitement</Link>
        </div>

        {/* Standard */}
        <div className="pricing-card">
          <div className="plan-badge">Standard</div>
          <div className="plan-price">2 000€<span>/ an</span></div>
          <p className="plan-desc">Pour les écoles qui veulent comprendre leurs données globales.</p>
          <ul className="plan-features">
            <li className="feature-yes">✓ Tout le plan Découverte</li>
            <li className="feature-yes">✓ Accès au Dashboard KPI basique</li>
            <li className="feature-yes">✓ Analyse des 4 grands critères</li>
            <li className="feature-yes">✓ Suivi des retours par formation</li>
            <li className="feature-no">✗ Alertes prédictives</li>
          </ul>
          <Link href="/login" className="btn-pricing btn-standard-pricing">Choisir Standard</Link>
        </div>

        {/* Pro */}
        <div className="pricing-card premium-card">
          <div className="popular-badge">⭐ Recommandé</div>
          <div className="plan-badge">Pro / Premium</div>
          <div className="plan-price">2 700€<span>/ an</span></div>
          <p className="plan-desc">La solution complète pour piloter la qualité et prouver votre sérieux.</p>
          <ul className="plan-features">
            <li className="feature-yes">✓ Tout le plan Standard</li>
            <li className="feature-yes">✓ <strong>Tous les KPI détaillés</strong></li>
            <li className="feature-yes">✓ Alertes de l'IA en temps réel</li>
            <li className="feature-yes">✓ Organisation de "Jam d'avis" sur campus</li>
            <li className="feature-yes">✓ Badge "Partenaire Certifié"</li>
          </ul>
          <Link href="/login" className="btn-pricing btn-premium-pricing">Passer au Premium</Link>
        </div>
      </div>

      {/* Section des KPI */}
      <div className="kpi-section">
        <h2 className="kpi-showcase-title">Tout ce que vous débloquez</h2>
        <div className="kpi-showcase-grid">
          
          <div className="kpi-showcase-item">
            <div className="kpi-icon-wrapper" data-color="accent">
              {/* Icône Cible */}
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
            </div>
            <h3>Sens & Apprentissage</h3>
            <p>Mesurez si vos étudiants perçoivent la valeur de vos cours et le lien avec leur projet professionnel.</p>
          </div>
          
          <div className="kpi-showcase-item">
            <div className="kpi-icon-wrapper" data-color="vanilla">
              {/* Icône Mains */}
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 11L4 14a2 2 0 102.8 2.8L11 14" />
                <path d="M17 11l3 3a2 2 0 11-2.8 2.8L13 14" />
                <path d="M12 3v2M12 19v2" />
                <circle cx="12" cy="7" r="2" />
                <circle cx="12" cy="17" r="2" />
              </svg>
            </div>
            <h3>Qualité de l'accompagnement</h3>
            <p>Identifiez les moments de décrochage et évaluez la confiance des étudiants envers l'équipe pédagogique.</p>
          </div>
          
          <div className="kpi-showcase-item">
            <div className="kpi-icon-wrapper" data-color="sage">
              {/* Icône Cerveau */}
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4a4 4 0 00-4 4c0 2 2 3 2 5s-1 2-1 4a4 4 0 004 4" />
                <path d="M12 4a4 4 0 014 4c0 2-2 3-2 5s1 2 1 4a4 4 0 01-4 4" />
                <path d="M12 4v16" />
              </svg>
            </div>
            <h3>Analyse Sémantique (IA)</h3>
            <p>L'IA scanne les commentaires libres pour détecter les alertes (ex: "manque de suivi en stage") avant qu'elles ne deviennent critiques.</p>
          </div>
          
          <div className="kpi-showcase-item">
            <div className="kpi-icon-wrapper" data-color="sky">
              {/* Icône Graphique */}
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18" />
                <path d="M6 17v-4M10 17V9M14 17v-6M18 17V5" />
              </svg>
            </div>
            <h3>Employabilité perçue</h3>
            <p>Comparez le sentiment de préparation au monde professionnel entre vos différentes formations.</p>
          </div>

        </div>
      </div>

    </div>
  );
}