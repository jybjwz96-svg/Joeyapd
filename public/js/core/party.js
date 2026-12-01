/**
 * Feestplanningen aanmaken en afgeleide gegevens berekenen
 * (artikelenlijst, voortgang, planning).
 */
import { ITEMS, ITEM_BY_KEY } from '../data/items.js';
import { CONCEPT_BY_ID } from '../data/concepts.js';
import { STYLE_BY_ID } from '../data/styles.js';
import { CATEGORIES } from '../data/categories.js';
import { TASK_TEMPLATES } from '../data/tasks.js';
import { SCHEMA_VERSION, sanitizeParty } from './ops.js';
import { effectiveQty } from './calc.js';

export const STATUS_LABELS = {
  todo: 'Nog regelen',
  buy: 'Kopen',
  rent: 'Huren',
  have: 'Heb ik al',
  skip: 'Niet nodig',
};

export const PRIORITY_LABELS = { essentieel: 'Essentieel', aanbevolen: 'Aanbevolen', optioneel: 'Optioneel' };
const PRIORITY_RANK = { essentieel: 0, aanbevolen: 1, optioneel: 2 };

export const uid = (prefix = 'x') => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const normalizeName = (s) =>
  String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function itemState(priority, order, status) {
  return { status: status || (priority === 'optioneel' ? 'skip' : 'todo'), done: false, qty: null, priority, assignee: '', note: '', order };
}

/**
 * Nieuwe planning.
 * @param {object} o { conceptId?, name, guests, date, location, styleId, idea, categories?, itemKeys?, customItems? }
 */
export function createParty(o) {
  const concept = o.conceptId ? CONCEPT_BY_ID[o.conceptId] : null;
  const items = {};
  let order = 0;
  const add = (key, prio) => {
    const def = ITEM_BY_KEY[key];
    if (!def || items[key]) return;
    items[key] = itemState(prio || def.priority, order++);
  };

  if (concept) {
    for (const entry of concept.items) {
      const [key, prio] = Array.isArray(entry) ? entry : [entry];
      add(key, prio);
    }
  }
  // Eigen feest: kernartikelen van de gekozen categorieën.
  if (o.categories && o.categories.length) {
    for (const item of ITEMS) if (item.core && o.categories.includes(item.cat)) add(item.key);
  }
  for (const key of o.itemKeys || []) add(key, ITEM_BY_KEY[key]?.priority === 'optioneel' ? 'aanbevolen' : undefined);

  // Stijl: extra aanbevelingen als suggestie.
  const style = STYLE_BY_ID[o.styleId];
  if (style) for (const key of style.extraItems) add(key, 'optioneel');

  // Altijd de basis van een goede planning.
  add('gastenlijst');

  for (const c of o.customItems || []) {
    const key = uid('eigen');
    items[key] = { ...itemState('aanbevolen', order++), qty: c.qty ?? 1, custom: { name: c.name, cat: c.cat || 'praktisch', unit: c.unit || 'stuks', desc: '', buyable: true, search: c.name } };
  }

  const party = sanitizeParty({
    v: SCHEMA_VERSION,
    id: uid('p'),
    conceptId: concept ? concept.id : null,
    name: o.name || (concept ? concept.name : 'Mijn feest'),
    date: o.date || '',
    time: o.time || '',
    guests: o.guests || concept?.guests || 20,
    location: o.location || '',
    styleId: o.styleId || concept?.style || 'modern',
    idea: o.idea || '',
    items,
    tasks: [],
    createdAt: Date.now(),
  });
  party.tasks = generateTasks(party);
  return party;
}

/** Definitie van een artikel in een planning (bibliotheek of eigen artikel). */
export function defFor(key, state) {
  if (state && state.custom) {
    return {
      key,
      name: state.custom.name,
      cat: state.custom.cat,
      desc: state.custom.desc,
      unit: state.custom.unit,
      rule: { type: 'fixed', n: 1 },
      buyable: state.custom.buyable,
      search: state.custom.search || state.custom.name,
      custom: true,
    };
  }
  return ITEM_BY_KEY[key] || null;
}

/** Alle artikelen van een planning, met definitie, status en berekend aantal. */
export function resolveItems(party) {
  const list = [];
  for (const [key, state] of Object.entries(party.items)) {
    const def = defFor(key, state);
    if (!def) continue;
    const q = state.custom ? { qty: state.qty ?? 1, unit: def.unit, explain: 'Zelf ingesteld aantal', manual: true, calcQty: state.qty ?? 1 } : effectiveQty(def, state, party.guests);
    list.push({ key, def, state, q, priority: state.priority || def.priority, selected: state.status !== 'skip' });
  }
  list.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || (a.state.order ?? 0) - (b.state.order ?? 0));
  return list;
}

export function groupByCategory(list) {
  return CATEGORIES.map((c) => ({ cat: c, items: list.filter((i) => i.def.cat === c.id) })).filter((g) => g.items.length);
}

/** Zoekt een bestaand artikel met (bijna) dezelfde naam, om dubbelingen te voorkomen. */
export function findDuplicate(party, name) {
  const n = normalizeName(name);
  if (!n) return null;
  for (const [key, state] of Object.entries(party.items)) {
    const def = defFor(key, state);
    if (def && normalizeName(def.name) === n) return { key, def, state };
  }
  return null;
}

export function stats(party) {
  const list = resolveItems(party);
  const sel = list.filter((i) => i.selected);
  const s = {
    total: list.length,
    needed: sel.length,
    done: sel.filter((i) => i.state.done).length,
    open: sel.filter((i) => !i.state.done).length,
    buy: sel.filter((i) => i.state.status === 'buy' && !i.state.done).length,
    rent: sel.filter((i) => i.state.status === 'rent' && !i.state.done).length,
    have: sel.filter((i) => i.state.status === 'have').length,
    todo: sel.filter((i) => i.state.status === 'todo' && !i.state.done).length,
    skipped: list.length - sel.length,
    tasks: party.tasks.length,
    tasksDone: party.tasks.filter((t) => t.done).length,
  };
  const all = s.needed + s.tasks;
  s.progress = all ? Math.round(((s.done + s.tasksDone) / all) * 100) : 0;
  s.itemProgress = s.needed ? Math.round((s.done / s.needed) * 100) : 0;
  s.taskProgress = s.tasks ? Math.round((s.tasksDone / s.tasks) * 100) : 0;
  return s;
}

/* ── Planning ─────────────────────────────────────────────── */

export function generateTasks(party, keepFrom = []) {
  const sel = Object.entries(party.items).filter(([, s]) => s.status !== 'skip');
  const keys = new Set(sel.map(([k]) => k));
  const cats = new Set(sel.map(([k, s]) => defFor(k, s)?.cat));
  const statuses = new Set(sel.map(([, s]) => s.status));
  const prev = Object.fromEntries(keepFrom.map((t) => [t.id, t]));

  const auto = TASK_TEMPLATES.filter((t) =>
    (!t.ifItem || keys.has(t.ifItem)) &&
    (!t.ifCat || cats.has(t.ifCat)) &&
    (!t.ifStatus || statuses.has(t.ifStatus)) &&
    (!t.concepts || t.concepts.includes(party.conceptId))
  ).map((t) => ({
    id: t.id,
    title: prev[t.id]?.title ?? t.title,
    offset: prev[t.id]?.offset ?? t.offset,
    done: prev[t.id]?.done ?? false,
    assignee: prev[t.id]?.assignee ?? '',
    auto: true,
  }));
  const custom = keepFrom.filter((t) => !t.auto);
  return [...auto, ...custom];
}

export const PHASES = [
  { id: 'p8', label: '8 weken of meer vooraf', test: (o) => o <= -50 },
  { id: 'p4', label: '4 tot 7 weken vooraf', test: (o) => o <= -22 },
  { id: 'p2', label: '2 tot 3 weken vooraf', test: (o) => o <= -8 },
  { id: 'p1', label: 'De week ervoor', test: (o) => o <= -2 },
  { id: 'p0', label: 'De dag ervoor', test: (o) => o === -1 },
  { id: 'pd', label: 'Op de feestdag', test: (o) => o === 0 },
  { id: 'pa', label: 'Na afloop', test: (o) => o > 0 },
];

export function phaseOf(offset) {
  return PHASES.find((p) => p.test(offset)) || PHASES[PHASES.length - 1];
}

export function taskDate(party, offset) {
  if (!party.date) return null;
  const d = new Date(party.date + 'T12:00:00');
  d.setDate(d.getDate() + offset);
  return d;
}

export function daysUntil(party) {
  if (!party.date) return null;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const d = new Date(party.date + 'T12:00:00');
  return Math.round((d - today) / 86400000);
}

export function relativeLabel(offset) {
  if (offset === 0) return 'Op de feestdag';
  if (offset === -1) return '1 dag vooraf';
  if (offset === 1) return '1 dag na afloop';
  const abs = Math.abs(offset);
  const word = offset < 0 ? 'vooraf' : 'na afloop';
  if (abs % 7 === 0) return `${abs / 7} ${abs === 7 ? 'week' : 'weken'} ${word}`;
  return `${abs} dagen ${word}`;
}

export function dateToOffset(party, isoDate) {
  if (!party.date || !isoDate) return 0;
  const a = new Date(party.date + 'T12:00:00');
  const b = new Date(isoDate + 'T12:00:00');
  return Math.round((b - a) / 86400000);
}

export function formatDate(d, opts = { weekday: 'short', day: 'numeric', month: 'long' }) {
  if (!d) return '';
  const date = typeof d === 'string' ? new Date(d + 'T12:00:00') : d;
  return date.toLocaleDateString('nl-NL', opts);
}
