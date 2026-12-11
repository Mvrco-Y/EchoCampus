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

// Le type pour les formations (utilisé dans le Dashboard Premium)
export interface Program {
  id: string;
  name: string;
  score: number;
  reviews: number;
  trend: 'up' | 'down' | 'stable';
}

// L'interface principale de l'école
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
  
  // Propriétés Premium ajoutées récemment
  isPremium?: boolean;
  programs?: Program[];
}
