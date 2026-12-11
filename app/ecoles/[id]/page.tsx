// app/ecoles/[id]/page.tsx
import Link from 'next/link';
import { getSchool } from '../../../lib/data';
import './fiche.css';

// Le composant est asynchrone pour attendre les paramètres (règle Next.js 15+)
export default async function FicheEcole({ params }: { params: Promise<{ id: string }> }) {
  
  // On attend (await) que les paramètres soient résolus
  const resolvedParams = await params;
  
  // On récupère l'école grâce à son ID
  const school = getSchool(resolvedParams.id);

  // Si l'école n'existe pas, on affiche un message d'erreur
  if (!school) {
    return (
      <div className="fiche-container" style={{ textAlign: 'center', paddingTop: '5rem' }}>
        <h1>École introuvable</h1>
        <Link href="/ecoles" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
          Retour à l'annuaire
        </Link>
      </div>
    );
  }

  return (
    <div className="fiche-container">
      {/* En-tête de l'école */}
      <div className="fiche-header">
        <div className="fiche-title-row">
          <span className="fiche-logo">{school.logo}</span>
          <h1 className="fiche-name">{school.name}</h1>
        </div>
        <p className="fiche-global-score">
          Note globale : <strong>{school.globalScore} / 5</strong> ({school.reviewCount} avis vérifiés)
        </p>
      </div>

      <div className="fiche-grid">
        {/* Colonne de gauche : Les 4 scores */}
        <div className="fiche-scores-section">
          <h2>Notes par critère</h2>
          <div className="score-bar">
            <span>Cours</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${(school.scores.courses / 5) * 100}%` }}></div></div>
            <strong>{school.scores.courses}</strong>
          </div>
          <div className="score-bar">
            <span>Accompagnement</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${(school.scores.support / 5) * 100}%` }}></div></div>
            <strong>{school.scores.support}</strong>
          </div>
          <div className="score-bar">
            <span>Ambiance</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${(school.scores.atmosphere / 5) * 100}%` }}></div></div>
            <strong>{school.scores.atmosphere}</strong>
          </div>
          <div className="score-bar">
            <span>Employabilité</span>
            <div className="bar-bg"><div className="bar-fill" style={{ width: `${(school.scores.employability / 5) * 100}%` }}></div></div>
            <strong>{school.scores.employability}</strong>
          </div>
        </div>

        {/* Colonne de droite : Le résumé de l'IA */}
        <div className="fiche-ai-section">
          <h2>🤖 Analyse de l'IA</h2>
          <p className="ai-summary">{school.aiSummary}</p>
        </div>
      </div>

      {/* Section des avis */}
      <div className="fiche-reviews-section">
        <h2>Avis récents</h2>
        {school.recentReviews.length === 0 ? (
          <p className="no-reviews">Aucun avis détaillé pour le moment.</p>
        ) : (
          <div className="reviews-list">
            {school.recentReviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <strong>{review.author}</strong>
                  <span className="review-date">{review.date}</span>
                  {review.verified && <span className="badge-verified">✓ Avis vérifié</span>}
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>
        )}
        
        {/* Bouton pour donner un avis */}
        <div className="fiche-cta">
          <Link href="/avis" className="btn-primary">
            Donner mon avis sur cette école
          </Link>
        </div>
      </div>
    </div>
  );
}