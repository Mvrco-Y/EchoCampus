// lib/data.ts
import { mockSchools } from './mockData';
import { School, Review } from './types';

export function getSchools(): School[] {
  return mockSchools;
}

export function getSchool(id: string): School | undefined {
  return mockSchools.find((school) => school.id === id);
}

export function getReviews(schoolId: string): Review[] {
  const school = getSchool(schoolId);
  return school ? school.recentReviews : [];
}

// --- SIMULATION DE CONNEXION ---
// Pour l'instant, on dit que l'utilisateur n'est pas connecté.
// L'IA de design pourra passer cette variable à "true" pour voir le rendu.
export function isUserLoggedIn(): boolean {
  return false; 
}

// On simule aussi le rôle (étudiant ou école)
export function getUserRole(): 'student' | 'school' | null {
  return null; // ou 'student', ou 'school'
}

// lib/data.ts (à ajouter à la fin)

export function getCurrentStudent() {
  return {
    id: "student-1",
    name: "Marie L.",
    email: "marie.l@sup-rennes.fr",
    schoolId: "sup-rennes",
    schoolName: "Sup'Rennes Business School",
    reviewsCount: 2,
  };
}