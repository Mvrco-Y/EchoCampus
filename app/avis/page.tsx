// app/avis/page.tsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { getCurrentStudent } from '../../lib/data';
import { questionnaireQuestions } from '../../lib/questions';
import './avis.css';

export default function EspaceEtudiant() {
  const student = getCurrentStudent();
  const [showForm, setShowForm] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = questionnaireQuestions[currentQuestionIndex];
  const totalQuestions = questionnaireQuestions.length;
  const progressPercentage = ((currentQuestionIndex) / totalQuestions) * 100;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
    
    // Petit délai pour laisser l'animation de sélection se faire
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setSubmitted(true);
        setTimeout(() => {
          setShowForm(false);
          setSubmitted(false);
          setCurrentQuestionIndex(0);
          setAnswers({});
        }, 4000);
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  return (
    <div className="student-container">
      {/* 1. Profil de l'étudiant */}
      <div className="student-header">
        <div className="student-profile">
          <div className="avatar-large">🎓</div>
          <div>
            <h1 className="dash-title">Bonjour, {student.name}</h1>
            <p className="dash-subtitle">
              Étudiant(e) à <strong>{student.schoolName}</strong> • <span className="badge-certified">✓ Profil Vérifié</span>
            </p>
          </div>
        </div>
        <Link href="/ecoles" className="btn-ghost" style={{ border: '1px solid var(--line)', padding: '0.5rem 1rem' }}>
          Voir l'annuaire
        </Link>
      </div>

      <div className="student-grid">
        
        {/* Colonne de gauche : Mon historique */}
        <div className="student-history">
          <h2>Mon historique</h2>
          <div className="history-card">
            <div className="history-meta">
              <strong>{student.schoolName}</strong>
              <span>Novembre 2026</span>
            </div>
            <p>"Très bonne première année, les profs sont tops."</p>
            <div className="history-stars">★★★★★</div>
          </div>
        </div>

        {/* Colonne de droite : Le formulaire Premium */}
        <div className="student-action-area premium-form-area">
          
          {!showForm && !submitted && (
            <div className="cta-box">
              <div className="premium-icon">✨</div>
              <h2>Votre avis compte</h2>
              <p>Participez à l'amélioration de votre école. Un questionnaire rapide et 100% anonyme.</p>
              <button className="btn-primary premium-btn" onClick={() => setShowForm(true)}>
                Commencer le questionnaire
              </button>
            </div>
          )}

          {showForm && !submitted && (
            <div className="premium-questionnaire">
              {/* Barre de progression animée */}
              <div className="progress-container">
                <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <p className="progress-text">Question {currentQuestionIndex + 1} sur {totalQuestions}</p>

              <div className="question-content">
                <span className="question-category">{currentQuestion.category}</span>
                <h2 className="premium-question-label">{currentQuestion.label}</h2>

                {currentQuestion.type === 'likert' ? (
                  <div className="premium-likert-grid">
                    {[
                      { value: '1', label: 'Pas du tout d\'accord', emoji: '😠' },
                      { value: '2', label: 'Plutôt pas d\'accord', emoji: '🙁' },
                      { value: '3', label: 'Neutre', emoji: '😐' },
                      { value: '4', label: 'Plutôt d\'accord', emoji: '🙂' },
                      { value: '5', label: 'Tout à fait d\'accord', emoji: '🤩' }
                    ].map((option) => (
                      <button 
                        key={option.value}
                        className={`premium-option ${answers[currentQuestion.id] === option.value ? 'selected' : ''}`}
                        onClick={() => handleAnswer(option.value)}
                      >
                        <span className="option-emoji">{option.emoji}</span>
                        <span className="option-text">{option.label}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="premium-text-area">
                    <textarea 
                      placeholder="Exprimez-vous librement ici..."
                      className="premium-textarea"
                      rows={5}
                      onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: e.target.value })}
                    ></textarea>
                    <button className="btn-primary premium-btn" onClick={() => handleAnswer(answers[currentQuestion.id] || '')}>
                      Valider ma réponse
                    </button>
                  </div>
                )}
              </div>

              {currentQuestionIndex > 0 && (
                <button className="btn-back" onClick={handlePrevious}>
                  ← Question précédente
                </button>
              )}
            </div>
          )}

          {submitted && (
            <div className="success-message premium-success">
              <div className="success-icon">🎉</div>
              <h2>Merci pour votre contribution !</h2>
              <p>Vos réponses ont bien été enregistrées. L'IA d'EchoCampus va analyser vos retours pour aider votre école à progresser.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}