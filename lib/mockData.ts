// lib/mockData.ts
import { School } from './types';

export const mockSchools: School[] = [
  {
    id: "sup-rennes",
    name: "Sup'Rennes Business School",
    logo: "🏫",
    emailDomain: "sup-rennes.fr",
    globalScore: 4.2,
    scores: { courses: 4.5, support: 3.8, atmosphere: 4.0, employability: 4.5 },
    aiSummary: "Les étudiants saluent l'excellence des cours et l'employabilité, mais notent un manque de suivi individuel en milieu d'année. Thème récurrent : 'manque de suivi en stage'.",
    reviewCount: 124,
    recentReviews: [
      {
        id: "r1",
        author: "Marie L.",
        date: "2026-12-01",
        verified: true,
        scores: { courses: 5, support: 3, atmosphere: 4, employability: 5 },
        comment: "Les cours sont passionnants et les profs sont disponibles. Dommage que l'accompagnement pour trouver un stage ne soit pas plus poussé.",
      },
      {
        id: "r2",
        author: "Thomas D.",
        date: "2026-11-28",
        verified: true,
        scores: { courses: 4, support: 4, atmosphere: 4, employability: 4 },
        comment: "Bonne école dans l'ensemble, l'ambiance est super. Le réseau alumni commence à bien fonctionner.",
      },
      {
        id: "r5",
        author: "Julie M.",
        date: "2026-11-15",
        verified: true,
        scores: { courses: 5, support: 4, atmosphere: 4, employability: 5 },
        comment: "Très satisfaite de ma première année. Les intervenants sont de vrais professionnels du secteur.",
      }
    ],
  },
  {
    id: "isg-tech",
    name: "ISG Tech",
    logo: "💻",
    emailDomain: "isg-tech.fr",
    globalScore: 3.5,
    scores: { courses: 3.2, support: 3.8, atmosphere: 4.5, employability: 2.5 },
    aiSummary: "Très bonne ambiance et accompagnement, mais les étudiants s'inquiètent du manque de débouchés professionnels. Thème récurrent : 'réseau alumni insuffisant'.",
    reviewCount: 89,
    recentReviews: [
      {
        id: "r3",
        author: "Sarah K.",
        date: "2026-12-02",
        verified: true,
        scores: { courses: 3, support: 4, atmosphere: 5, employability: 2 },
        comment: "On s'y sent vraiment bien, l'ambiance est géniale. Par contre, pour trouver un job à la sortie, c'est compliqué sans réseau.",
      }
    ],
  },
  {
    id: "ecole-design",
    name: "École de Design de Bretagne",
    logo: "🎨",
    emailDomain: "edb.fr",
    globalScore: 4.8,
    scores: { courses: 4.9, support: 4.7, atmosphere: 4.8, employability: 4.8 },
    aiSummary: "Une école d'exception. Les retours sont unanimes sur la qualité des enseignements et le soutien constant apporté aux projets étudiants. Aucun point de vigilance détecté.",
    reviewCount: 45,
    recentReviews: [
      {
        id: "r4",
        author: "Lucas P.",
        date: "2026-11-30",
        verified: true,
        scores: { courses: 5, support: 5, atmosphere: 5, employability: 5 },
        comment: "Meilleure expérience de ma vie. Les profs sont des professionnels passionnés et on est vraiment soutenus.",
      }
    ],
  },
  {
    id: "esca-ouest",
    name: "ESCA Ouest",
    logo: "📊",
    emailDomain: "esca-ouest.fr",
    globalScore: 3.9,
    scores: { courses: 4.0, support: 3.5, atmosphere: 4.2, employability: 3.8 },
    aiSummary: "Bonne école de commerce généraliste. L'ambiance est sympa, mais l'accompagnement individualisé est jugé insuffisant par certains.",
    reviewCount: 210,
    recentReviews: [
      {
        id: "r6",
        author: "Antoine R.",
        date: "2026-11-20",
        verified: true,
        scores: { courses: 4, support: 3, atmosphere: 4, employability: 4 },
        comment: "Les cours sont bien, mais on se sent un peu perdu parfois. Il faudrait plus de suivi individuel.",
      }
    ],
  },
  {
    id: "epitech-rennes",
    name: "Epitech Rennes",
    logo: "🖥️",
    emailDomain: "epitech.eu",
    globalScore: 4.0,
    scores: { courses: 4.8, support: 3.0, atmosphere: 3.5, employability: 4.9 },
    aiSummary: "Excellente formation technique et très bonne employabilité, mais l'accompagnement est très autonome (voire brutal pour certains).",
    reviewCount: 315,
    recentReviews: [
      {
        id: "r7",
        author: "Kevin B.",
        date: "2026-11-25",
        verified: true,
        scores: { courses: 5, support: 2, atmosphere: 3, employability: 5 },
        comment: "Si vous aimez coder et être livré à vous-même, c'est parfait. Mais ne comptez pas sur les profs pour vous tenir la main.",
      }
    ],
  },
  {
    id: "school-of-code",
    name: "School of Code",
    logo: "⌨️",
    emailDomain: "schoolofcode.fr",
    globalScore: 3.2,
    scores: { courses: 3.5, support: 4.0, atmosphere: 4.5, employability: 2.0 },
    aiSummary: "Ambiance startup très appréciée, mais les étudiants peinent à trouver un emploi stable à la sortie. Manque de reconnaissance du diplôme.",
    reviewCount: 56,
    recentReviews: [
      {
        id: "r8",
        author: "Chloé V.",
        date: "2026-11-10",
        verified: true,
        scores: { courses: 3, support: 5, atmosphere: 5, employability: 2 },
        comment: "Super ambiance et très bon accompagnement, mais le diplôme n'est pas encore assez reconnu par les entreprises.",
      }
    ],
  },
];