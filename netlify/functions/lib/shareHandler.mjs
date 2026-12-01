/**
 * Logica voor gedeelde planningen, los van Netlify zodat hij lokaal en in
 * tests met een geheugen-opslag kan draaien.
 *
 * API (JSON):
 *   POST /api/share                 body { party }        → 201 { id, rev, party }
 *   GET  /api/share?id=ID                                 → 200 { id, rev, party }
 *   POST /api/share?id=ID           body { ops: [...] }   → 200 { id, rev, party }
 *
 * Iedereen met de link kan de planning bekijken en bijwerken (zoals een
 * gedeeld document). De link-ID is lang en willekeurig.
 */
import { applyOps, sanitizeParty } from '../../../public/js/core/ops.js';

const ID_RE = /^[a-z0-9]{12,32}$/;
const MAX_BODY = 256 * 1024;
const MAX_OPS = 200;

const json = (status, data) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

function newId() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => (b % 36).toString(36)).join('') + Date.now().toString(36).slice(-4);
}

async function readBody(req) {
  const text = await req.text();
  if (text.length > MAX_BODY) throw Object.assign(new Error('Te groot'), { status: 413 });
  try {
    return JSON.parse(text || '{}');
  } catch {
    throw Object.assign(new Error('Ongeldige JSON'), { status: 400 });
  }
}

/** @param {() => Promise<import('@netlify/blobs').Store> | import('@netlify/blobs').Store} getStore */
export function createShareHandler(getStore) {
  return async function handler(req) {
    try {
      const url = new URL(req.url);
      const id = url.searchParams.get('id');
      const store = await getStore();

      if (req.method === 'GET') {
        if (!id || !ID_RE.test(id)) return json(400, { error: 'Ongeldige link' });
        const entry = await store.get(id, { type: 'json' });
        if (!entry) return json(404, { error: 'Deze gedeelde planning bestaat niet (meer).' });
        return json(200, { id, rev: entry.rev, party: entry.party });
      }

      if (req.method !== 'POST') return json(405, { error: 'Methode niet toegestaan' });
      const body = await readBody(req);

      // Nieuwe gedeelde planning
      if (!id) {
        const party = sanitizeParty(body.party);
        delete party.shareId;
        for (let attempt = 0; attempt < 3; attempt++) {
          const newKey = newId();
          const res = await store.setJSON(newKey, { rev: 1, party, createdAt: Date.now() }, { onlyIfNew: true });
          if (res?.modified !== false) return json(201, { id: newKey, rev: 1, party });
        }
        return json(500, { error: 'Kon geen link aanmaken, probeer het opnieuw.' });
      }

      // Wijzigingen doorvoeren (met optimistische vergrendeling)
      if (!ID_RE.test(id)) return json(400, { error: 'Ongeldige link' });
      const ops = Array.isArray(body.ops) ? body.ops.slice(0, MAX_OPS) : [];
      for (let attempt = 0; attempt < 6; attempt++) {
        const cur = await store.getWithMetadata(id, { type: 'json' });
        if (!cur || !cur.data) return json(404, { error: 'Deze gedeelde planning bestaat niet (meer).' });
        const party = applyOps(cur.data.party, ops);
        const next = { ...cur.data, rev: (cur.data.rev || 0) + 1, party };
        if (JSON.stringify(next).length > MAX_BODY) return json(413, { error: 'Planning is te groot' });
        const res = await store.setJSON(id, next, cur.etag ? { onlyIfMatch: cur.etag } : {});
        if (res?.modified !== false) return json(200, { id, rev: next.rev, party });
        await new Promise((r) => setTimeout(r, 40 * (attempt + 1)));
      }
      return json(409, { error: 'Er werd tegelijk gewijzigd. Probeer het opnieuw.' });
    } catch (err) {
      return json(err.status || 500, { error: err.status ? err.message : 'Er ging iets mis op de server.' });
    }
  };
}

/** Eenvoudige geheugen-opslag met dezelfde interface (lokale ontwikkeling en tests). */
export function createMemoryStore() {
  const data = new Map();
  let counter = 0;
  return {
    async get(key) {
      return data.has(key) ? structuredClone(data.get(key).value) : null;
    },
    async getWithMetadata(key) {
      if (!data.has(key)) return null;
      const e = data.get(key);
      return { data: structuredClone(e.value), etag: e.etag, metadata: {} };
    },
    async setJSON(key, value, opts = {}) {
      const cur = data.get(key);
      if (opts.onlyIfNew && cur) return { modified: false };
      if (opts.onlyIfMatch && (!cur || cur.etag !== opts.onlyIfMatch)) return { modified: false };
      const etag = `"${++counter}"`;
      data.set(key, { value: structuredClone(value), etag });
      return { modified: true, etag };
    },
  };
}
