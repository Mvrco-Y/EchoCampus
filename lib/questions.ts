// lib/questions.ts

export interface Question {
  id: string;
  category: 'Cours' | 'Accompagnement' | 'Ambiance' | 'Employabilité';
  label: string;
  type: 'likert' | 'text'; // likert = échelle de 1 à 5, text = champ libre
}

export const questionnaireQuestions: Question[] = [
  // --- CATÉGORIE : COURS (Perception de l'apprentissage) ---
  {
    id: 'q1',
    category: 'Cours',
    label: "Je ressens du sens dans ma formation.",
    type: 'likert',
  },
  {
    id: 'q2',
    category: 'Cours',
    label: "Je perçois clairement ce que mes apprentissages m'apportent.",
    type: 'likert',
  },
  {
    id: 'q3',
    category: 'Cours',
    label: "Je vois le lien entre mes cours et mon projet professionnel.",
    type: 'likert',
  },
  
  // --- CATÉGORIE : ACCOMPAGNEMENT ---
  {
    id: 'q4',
    category: 'Accompagnement',
    label: "Je me sens en confiance dans mon école pour réussir mon parcours.",
    type: 'likert',
  },
  {
    id: 'q5',
    category: 'Accompagnement',
    label: "Je sais vers qui me tourner lorsque j'ai besoin de soutien.",
    type: 'likert',
  },
  {
    id: 'q6',
    category: 'Accompagnement',
    label: "J'ai confiance dans la manière dont je suis évalué(e).",
    type: 'likert',
  },

  // --- CATÉGORIE : AMBIANCE ---
  {
    id: 'q7',
    category: 'Ambiance',
    label: "Je me sens membre d'une communauté étudiante vivante.",
    type: 'likert',
  },
  {
    id: 'q8',
    category: 'Ambiance',
    label: "Je me sens écouté(e) dans mon parcours d'apprentissage.",
    type: 'likert',
  },
  {
    id: 'q9',
    category: 'Ambiance',
    label: "Je crée facilement des liens avec les autres étudiants.",
    type: 'likert',
  },

  // --- CATÉGORIE : EMPLOYABILITÉ (Question libre) ---
  {
    id: 'q10',
    category: 'Employabilité',
    label: "Pour réussir davantage, j'ai besoin de :",
    type: 'text', // Champ libre
  },
];