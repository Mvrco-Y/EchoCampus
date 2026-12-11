// lib/types.ts

export interface Scores {
  courses: number;
  support: number;
  atmosphere: number;
  employability: number;
}

export interface Review {
  id: string;
  author: string;
  date: string;
  verified: boolean;
  scores: Scores;
  comment: string;
}

// NOUVEAU : On déclare le type pour les formations
export interface Program {
  id: string;
  name: string;
  score: number;
  reviews: number;
  trend: 'up' | 'down' | 'stable';
}

export interface School {
  id: string;
  name: string;
  logo: string;
  emailDomain: string;
  globalScore: number;
  scores: Scores;
  aiSummary: string;
  reviewCount: number;
  recentReviews: Review[];
  
  // NOUVEAU : On ajoute la propriété à l'interface
  isPremium?: boolean;
  programs?: Program[];
}