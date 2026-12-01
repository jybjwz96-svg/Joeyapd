/**
 * Categorieën van benodigdheden. Volgorde = volgorde op de feestpagina.
 * `icon` verwijst naar een symbool in js/ui/icons.js.
 */
export const CATEGORIES = [
  { id: 'decoratie',  name: 'Decoratie',          icon: 'decor' },
  { id: 'verlichting', name: 'Verlichting',        icon: 'light' },
  { id: 'meubilair',  name: 'Meubilair',          icon: 'chair' },
  { id: 'catering',   name: 'Eten & catering',    icon: 'food' },
  { id: 'servies',    name: 'Servies & bestek',   icon: 'plate' },
  { id: 'dranken',    name: 'Dranken',            icon: 'drink' },
  { id: 'muziek',     name: 'Geluid & muziek',    icon: 'music' },
  { id: 'partytent',  name: 'Partytenten & buiten', icon: 'tent' },
  { id: 'spelletjes', name: 'Spelletjes & activiteiten', icon: 'game' },
  { id: 'entourage',  name: 'Entourage & kleding', icon: 'sparkle' },
  { id: 'praktisch',  name: 'Praktisch',          icon: 'list' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
