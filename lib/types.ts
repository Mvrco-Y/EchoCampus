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
}