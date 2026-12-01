/**
 * Feestidee → checklist.
 *
 * Nu: een regelgebaseerde herkenning van trefwoorden in de vrije omschrijving.
 * Later: vervang `analyzeIdea` door een aanroep naar een AI-endpoint
 * (bijvoorbeeld een Netlify Function) die hetzelfde resultaatformaat teruggeeft:
 *
 *   { itemKeys: string[], categories: string[], guests?: number,
 *     styleId?: string, conceptId?: string, notes: string[] }
 *
 * De rest van de app hoeft dan niet te veranderen.
 */
import { ITEMS } from '../data/items.js';
import { STYLES } from '../data/styles.js';
import { CONCEPTS } from '../data/concepts.js';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const CONCEPT_HINTS = {
  verjaardag: ['verjaardag', 'jarig', 'birthday', 'wordt '],
  kinderfeest: ['kinderfeest', 'kinderen', 'kids', 'kinderpartijtje'],
  zomerfeest: ['zomer', 'tuinfeest', 'zon'],
  barbecue: ['bbq', 'barbecue', 'grill'],
  kerst: ['kerst', 'christmas'],
  'oud-en-nieuw': ['oud en nieuw', 'oud & nieuw', 'oudejaar', 'nieuwjaar', 'jaarwisseling'],
  halloween: ['halloween', 'griezel', 'spook'],
  babyshower: ['babyshower', 'baby shower', 'genderreveal', 'gender reveal'],
  bruiloft: ['bruiloft', 'trouw', 'huwelijk', 'jubileum', 'wedding'],
  geslaagd: ['geslaagd', 'diploma', 'examen'],
};

export function analyzeIdea(text) {
  const t = norm(text || '');
  const result = { itemKeys: [], categories: [], notes: [] };
  if (!t.trim()) return result;

  const found = new Set();
  for (const item of ITEMS) {
    const words = [...(item.keywords || [])];
    if (words.some((w) => t.includes(norm(w)))) found.add(item.key);
  }

  // Concept herkennen → de artikelen van dat concept als basis meenemen.
  for (const [id, hints] of Object.entries(CONCEPT_HINTS)) {
    if (hints.some((h) => t.includes(h))) {
      result.conceptId = id;
      const c = CONCEPTS.find((x) => x.id === id);
      result.notes.push(`Herkend als ${c.name.toLowerCase()}: passende artikelen toegevoegd.`);
      for (const entry of c.items) {
        const [key, prio] = Array.isArray(entry) ? entry : [entry];
        if (prio !== 'optioneel') found.add(key);
      }
      break;
    }
  }

  const g = t.match(/(\d{1,4})\s*(gasten|personen|mensen|man|pers)/);
  if (g) {
    result.guests = Number(g[1]);
    result.notes.push(`${g[1]} gasten herkend.`);
  }

  for (const s of STYLES) {
    if (t.includes(norm(s.name)) || t.includes(norm(s.keyword))) {
      result.styleId = s.id;
      result.notes.push(`Stijl ${s.name} herkend.`);
      break;
    }
  }

  if (/buiten|tuin|strand|park|terras/.test(t)) {
    ['partytent', 'lichtsnoeren', 'muggen', 'koelbox'].forEach((k) => found.add(k));
    result.notes.push('Buitenfeest: partytent, verlichting en koeling toegevoegd.');
  }
  if (/dans|dansen|disco/.test(t)) ['discolamp', 'speaker', 'dj'].forEach((k) => found.add(k));
  if (/diner|dineren|aan tafel/.test(t)) ['diner', 'tafels', 'stoelen', 'borden', 'bestek', 'glazen', 'wijn'].forEach((k) => found.add(k));

  result.itemKeys = [...found];
  const cats = new Set(result.itemKeys.map((k) => ITEMS.find((i) => i.key === k)?.cat).filter(Boolean));
  result.categories = [...cats];
  if (!result.itemKeys.length) result.notes.push('Geen specifieke benodigdheden herkend; we gebruiken de standaardlijst van je gekozen categorieën.');
  return result;
}
