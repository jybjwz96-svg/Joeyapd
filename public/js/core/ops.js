/**
 * Alle wijzigingen aan een feestplanning lopen via `applyOp`.
 *
 * Deze module is bewust "puur" (geen DOM, geen opslag, geen imports) zodat
 * dezelfde code zowel in de browser als in de Netlify Function voor gedeelde
 * planningen draait. Daardoor kunnen meerdere mensen tegelijk wijzigingen
 * doorsturen zonder elkaars werk te overschrijven: de server past losse
 * operaties toe in plaats van hele documenten te vervangen.
 */

export const SCHEMA_VERSION = 1;
export const STATUSES = ['todo', 'buy', 'rent', 'have', 'skip'];
export const PRIORITIES = ['essentieel', 'aanbevolen', 'optioneel'];
export const MAX_ITEMS = 400;
export const MAX_TASKS = 300;

const KEY_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

const str = (v, max = 200) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '');
const num = (v, min, max) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return Math.min(max, Math.max(min, n));
};
const bool = (v) => v === true;
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

function cleanCustom(c) {
  if (!c || typeof c !== 'object') return undefined;
  return {
    name: str(c.name, 80) || 'Eigen artikel',
    cat: str(c.cat, 32) || 'praktisch',
    unit: str(c.unit, 20) || 'stuks',
    desc: str(c.desc, 240),
    buyable: c.buyable !== false,
    search: str(c.search, 120),
  };
}

export function cleanItemFields(f = {}, base = {}) {
  const out = { ...base };
  if ('status' in f && STATUSES.includes(f.status)) out.status = f.status;
  if ('done' in f) out.done = bool(f.done);
  if ('qty' in f) out.qty = f.qty === null ? null : num(f.qty, 0, 100000);
  if ('priority' in f && PRIORITIES.includes(f.priority)) out.priority = f.priority;
  if ('assignee' in f) out.assignee = str(f.assignee, 40);
  if ('note' in f) out.note = str(f.note, 300);
  if ('order' in f) out.order = num(f.order, 0, 1e9) ?? 0;
  if ('custom' in f) out.custom = cleanCustom(f.custom);
  // Consistentie: "heb ik al" is per definitie geregeld; "niet nodig" kan niet afgevinkt zijn.
  if (out.status === 'have') out.done = true;
  if (out.status === 'skip') out.done = false;
  return out;
}

export function cleanTask(t = {}, base = {}) {
  const out = { ...base };
  if ('id' in t && typeof t.id === 'string' && KEY_RE.test(t.id)) out.id = t.id;
  if ('title' in t) out.title = str(t.title, 160) || out.title || 'Taak';
  if ('offset' in t) out.offset = num(t.offset, -730, 365) ?? 0;
  if ('done' in t) out.done = bool(t.done);
  if ('auto' in t) out.auto = bool(t.auto);
  if ('assignee' in t) out.assignee = str(t.assignee, 40);
  return out;
}

export function cleanMeta(f = {}) {
  const out = {};
  if ('name' in f) out.name = str(f.name, 80) || 'Mijn feest';
  if ('date' in f) out.date = isDate(f.date) ? f.date : '';
  if ('guests' in f) out.guests = Math.round(num(f.guests, 1, 2000) ?? 20);
  if ('location' in f) out.location = str(f.location, 120);
  if ('styleId' in f) out.styleId = str(f.styleId, 32);
  if ('idea' in f) out.idea = str(f.idea, 2000);
  if ('time' in f) out.time = /^\d{2}:\d{2}$/.test(f.time) ? f.time : '';
  return out;
}

/** Valideert een volledige planning (bijvoorbeeld bij het aanmaken van een gedeelde link). */
export function sanitizeParty(p) {
  if (!p || typeof p !== 'object') throw new Error('Ongeldige planning');
  const meta = cleanMeta({ name: p.name, date: p.date, guests: p.guests, location: p.location, styleId: p.styleId, idea: p.idea, time: p.time ?? '' });
  const items = {};
  const entries = Object.entries(p.items && typeof p.items === 'object' ? p.items : {}).slice(0, MAX_ITEMS);
  for (const [k, v] of entries) {
    if (!KEY_RE.test(k)) continue;
    items[k] = cleanItemFields(v || {}, { status: 'todo', done: false, qty: null, assignee: '', note: '', order: 0 });
  }
  const tasks = (Array.isArray(p.tasks) ? p.tasks : [])
    .slice(0, MAX_TASKS)
    .map((t) => cleanTask(t, { title: 'Taak', offset: 0, done: false, auto: false, assignee: '' }))
    .filter((t) => t.id);
  return {
    v: SCHEMA_VERSION,
    id: typeof p.id === 'string' && KEY_RE.test(p.id) ? p.id : 'p-' + Math.random().toString(36).slice(2, 10),
    conceptId: str(p.conceptId, 32) || null,
    ...meta,
    items,
    tasks,
    createdAt: num(p.createdAt, 0, 1e14) ?? Date.now(),
    updatedAt: Date.now(),
  };
}

/**
 * Past één operatie toe en geeft een NIEUW planningsobject terug.
 * Onbekende of ongeldige operaties worden genegeerd (de planning blijft gelijk).
 */
export function applyOp(party, op) {
  if (!party || !op || typeof op !== 'object') return party;
  const p = { ...party, items: { ...party.items }, tasks: [...party.tasks] };

  switch (op.t) {
    case 'meta':
      Object.assign(p, cleanMeta(op.f));
      break;

    case 'item': {
      const cur = p.items[op.k];
      if (!cur) return party;
      p.items[op.k] = cleanItemFields(op.f, cur);
      break;
    }

    case 'addItem': {
      if (typeof op.k !== 'string' || !KEY_RE.test(op.k)) return party;
      if (Object.keys(p.items).length >= MAX_ITEMS && !p.items[op.k]) return party;
      const base = p.items[op.k] || { status: 'todo', done: false, qty: null, assignee: '', note: '', order: Date.now() % 1e9 };
      p.items[op.k] = cleanItemFields(op.v || {}, base);
      break;
    }

    case 'delItem':
      if (!p.items[op.k] || !p.items[op.k].custom) return party;
      delete p.items[op.k];
      break;

    case 'task': {
      const i = p.tasks.findIndex((t) => t.id === op.id);
      if (i < 0) return party;
      p.tasks[i] = cleanTask({ ...op.f, id: undefined }, p.tasks[i]);
      break;
    }

    case 'addTask': {
      if (p.tasks.length >= MAX_TASKS) return party;
      const t = cleanTask(op.v || {}, { title: 'Taak', offset: 0, done: false, auto: false, assignee: '' });
      if (!t.id || p.tasks.some((x) => x.id === t.id)) return party;
      p.tasks.push(t);
      break;
    }

    case 'delTask':
      p.tasks = p.tasks.filter((t) => t.id !== op.id);
      break;

    case 'tasks': {
      if (!Array.isArray(op.v)) return party;
      const seen = new Set();
      p.tasks = op.v
        .slice(0, MAX_TASKS)
        .map((t) => cleanTask(t, { title: 'Taak', offset: 0, done: false, auto: false, assignee: '' }))
        .filter((t) => t.id && !seen.has(t.id) && seen.add(t.id));
      break;
    }

    default:
      return party;
  }

  p.updatedAt = Date.now();
  return p;
}

export function applyOps(party, ops) {
  return (Array.isArray(ops) ? ops : []).reduce(applyOp, party);
}
