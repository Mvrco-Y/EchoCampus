// app/ecoles/[id]/fiche-extra.ts
// Données de DÉMONSTRATION (jams, événements) + images.
// Tout est fictif et signalé comme tel sur la page. Quand les vraies données existeront
// (lib/types.ts), il suffira de remplacer extraFor().

import type { School } from '../../../lib/types';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Mêmes noms de fichiers que l'annuaire (public/ecoles/), majuscules comprises.
const IMAGES = [
  { match: 'mydigitalschool', logo: 'mydigital-logo.png', cover: 'mds-cover.png' },
  { match: 'mds',             logo: 'mydigital-logo.png', cover: 'mds-cover.png' },
  { match: 'epitech',         logo: 'Epitech-logo.png',   cover: 'Epitech-cover.png' },
  { match: 'isg',             logo: 'ISG-logo.png',       cover: 'Isg-cover.png' },
  { match: 'tunon',           logo: 'Tunon-logo.png',     cover: 'Tunon-cover.png' },
  { match: 'win',             logo: 'Win-logo.png',       cover: 'win-cover.png' },
  { match: 'business',        logo: 'BusinessSchool-logo.png', cover: 'BusinessSchool-cover.png' },
];

export function imagesFor(id: string, name: string, logoField: string) {
  const words = norm(`${name} ${id}`).split(/[^a-z0-9]+/);
  const f = IMAGES.find((i) => words.includes(i.match));
  return {
    logo: /^(\/|https?:)/.test(logoField) ? logoField : `/ecoles/${f ? f.logo : `${id}-logo.png`}`,
    cover: `/ecoles/${f ? f.cover : `${id}-cover.png`}`,
  };
}

export type JamResult = { label: string; before: number; after: number };
export type Jam = { id: string; title: string; date: string; participants: number; results: JamResult[] };
export type NextJam = { date: string; time: string; place: string };
export type SchoolEvent = { id: string; day: string; month: string; type: string; title: string; time: string; place: string };

const hashOf = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const round1 = (n: number) => Math.round(n * 10) / 10;
const clamp = (n: number) => Math.min(5, Math.max(1, n));

export function extraFor(school: School) {
  const h = hashOf(school.id);
  const labels: [keyof School['scores'], string][] = [
    ['courses', 'Cours'], ['support', 'Accompagnement'], ['atmosphere', 'Ambiance'], ['employability', 'Employabilité'],
  ];
  const makeResults = (shift: number): JamResult[] =>
    labels.map(([k, label], i) => {
      const d = (((h >> (i + shift)) % 9) - 2) / 10; // de -0,2 à +0,6
      const after = school.scores[k];
      return { label, before: round1(clamp(after - d)), after };
    });

  const pastCount = h % 3; // 0, 1 ou 2 jams déjà réalisés
  const jams: Jam[] = [
    { id: 'j2', title: 'Jam de rentrée', date: '14 oct. 2026', participants: Math.max(8, Math.round(school.reviewCount * 0.3)), results: makeResults(1) },
    { id: 'j1', title: 'Jam de fin de semestre', date: '24 juin 2026', participants: Math.max(6, Math.round(school.reviewCount * 0.22)), results: makeResults(3) },
  ].slice(0, pastCount);

  const nextJam: NextJam | null = h % 4 === 0 ? null : { date: 'Mercredi 20 janvier 2027', time: '12h15 – 13h30', place: 'Sur le campus' };

  const events: SchoolEvent[] = [
    { id: 'e1', day: '16', month: 'JANV.', type: 'Portes ouvertes', title: `Journée portes ouvertes ${school.name}`, time: '10h – 17h', place: 'Campus' },
    { id: 'e2', day: '04', month: 'FÉVR.', type: 'Rencontre', title: 'Rencontre avec des anciens étudiants', time: '18h30', place: 'Campus' },
    { id: 'e3', day: '11', month: 'MARS', type: 'Séminaire', title: 'Séminaire : réussir son alternance', time: '14h', place: 'En ligne' },
  ];

  return { jams, nextJam, events, tone: h % 5 };
}