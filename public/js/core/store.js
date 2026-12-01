/**
 * Centrale state: alle planningen van deze bezoeker, automatisch opgeslagen.
 * Elke wijziging loopt via `dispatch(partyId, op)` (zie ops.js). Voor gedeelde
 * planningen worden dezelfde operaties ook naar de server gestuurd.
 */
import { applyOp } from './ops.js';
import { read, write, remove } from './storage.js';
import { CONFIG } from '../config.js';

const listeners = new Set();
let index = read('parties', []);
if (!Array.isArray(index)) index = [];
const cache = new Map();

/* ── basis ─────────────────────────────────────────────────── */

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit(partyId, source) {
  for (const fn of listeners) fn(partyId, source);
}

export function listParties() {
  return index.map(getParty).filter(Boolean).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function getParty(id) {
  if (cache.has(id)) return cache.get(id);
  const p = read('party:' + id);
  if (p) cache.set(id, p);
  return p;
}

export function saveParty(party) {
  cache.set(party.id, party);
  write('party:' + party.id, party);
  if (!index.includes(party.id)) {
    index.unshift(party.id);
    write('parties', index);
  }
}

export function deleteParty(id) {
  cache.delete(id);
  remove('party:' + id);
  index = index.filter((x) => x !== id);
  write('parties', index);
  emit(id, 'delete');
}

export function dispatch(partyId, op) {
  const cur = getParty(partyId);
  if (!cur) return;
  const next = applyOp(cur, op);
  if (next === cur) return;
  next.shareId = cur.shareId;
  next.shareRev = cur.shareRev;
  saveParty(next);
  emit(partyId, 'local');
  if (cur.shareId) queueRemote(partyId, op);
}

/* ── delen / synchroniseren ────────────────────────────────── */

const pending = new Map(); // partyId → ops[]
const timers = new Map();
const syncState = new Map(); // partyId → 'ok' | 'saving' | 'offline' | 'error'

export function getSyncState(partyId) {
  return syncState.get(partyId) || 'ok';
}
function setSync(partyId, s) {
  if (syncState.get(partyId) === s) return;
  syncState.set(partyId, s);
  emit(partyId, 'sync');
}

async function api(path, options = {}) {
  const res = await fetch(CONFIG.shareApi + path, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options.headers || {}) },
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* geen JSON: backend niet beschikbaar */
  }
  if (!res.ok || !data) {
    const err = new Error((data && data.error) || 'De deelservice is niet bereikbaar.');
    err.status = res.status;
    throw err;
  }
  return data;
}

function adoptRemote(partyId, remote, rev) {
  const cur = getParty(partyId);
  if (!cur) return;
  const merged = { ...remote, id: partyId, shareId: cur.shareId, shareRev: rev };
  saveParty(merged);
  emit(partyId, 'remote');
}

function queueRemote(partyId, op) {
  if (!pending.has(partyId)) pending.set(partyId, []);
  pending.get(partyId).push(op);
  setSync(partyId, 'saving');
  clearTimeout(timers.get(partyId));
  timers.set(partyId, setTimeout(() => flush(partyId), 500));
}

export async function flush(partyId) {
  const party = getParty(partyId);
  const ops = pending.get(partyId);
  if (!party || !party.shareId || !ops || !ops.length) return;
  pending.set(partyId, []);
  try {
    const data = await api(`?id=${encodeURIComponent(party.shareId)}`, { method: 'POST', body: JSON.stringify({ ops }) });
    // Alleen overnemen als er intussen geen nieuwe lokale wijzigingen zijn.
    if (!(pending.get(partyId) || []).length) adoptRemote(partyId, data.party, data.rev);
    setSync(partyId, 'ok');
  } catch (err) {
    // Terugzetten en later opnieuw proberen.
    pending.set(partyId, [...ops, ...(pending.get(partyId) || [])]);
    setSync(partyId, err.status === 404 ? 'error' : 'offline');
    if (err.status !== 404) {
      clearTimeout(timers.get(partyId));
      timers.set(partyId, setTimeout(() => flush(partyId), 5000));
    }
  }
}

/** Maakt een deelbare link. Geeft de share-ID terug. */
export async function shareParty(partyId) {
  const party = getParty(partyId);
  if (!party) throw new Error('Planning niet gevonden');
  if (party.shareId) return party.shareId;
  const { shareId, shareRev, ...clean } = party;
  const data = await api('', { method: 'POST', body: JSON.stringify({ party: clean }) });
  const next = { ...getParty(partyId), shareId: data.id, shareRev: data.rev };
  saveParty(next);
  emit(partyId, 'local');
  return data.id;
}

/** Stopt met synchroniseren op dit apparaat (de online versie blijft bestaan). */
export function unlinkShare(partyId) {
  const p = getParty(partyId);
  if (!p) return;
  const { shareId, shareRev, ...rest } = p;
  saveParty(rest);
  emit(partyId, 'local');
}

/** Opent een gedeelde planning via de link; slaat een lokale kopie op die blijft synchroniseren. */
export async function openShared(shareId) {
  const existing = listParties().find((p) => p.shareId === shareId);
  const data = await api(`?id=${encodeURIComponent(shareId)}`);
  if (existing) {
    if (!(pending.get(existing.id) || []).length) adoptRemote(existing.id, data.party, data.rev);
    return existing.id;
  }
  const id = 's-' + shareId.slice(0, 24);
  saveParty({ ...data.party, id, shareId, shareRev: data.rev, joined: true });
  emit(id, 'remote');
  return id;
}

/** Haalt wijzigingen van anderen op. */
export async function pull(partyId) {
  const party = getParty(partyId);
  if (!party || !party.shareId) return;
  if ((pending.get(partyId) || []).length) return flush(partyId);
  try {
    const data = await api(`?id=${encodeURIComponent(party.shareId)}`);
    if (data.rev !== party.shareRev && !(pending.get(partyId) || []).length) adoptRemote(partyId, data.party, data.rev);
    setSync(partyId, 'ok');
  } catch (err) {
    setSync(partyId, err.status === 404 ? 'error' : 'offline');
  }
}

/* ── naam van de bezoeker (voor "ik neem dit op me") ──────── */
export const getMyName = () => read('myName', '');
export const setMyName = (n) => write('myName', String(n || '').trim().slice(0, 40));
