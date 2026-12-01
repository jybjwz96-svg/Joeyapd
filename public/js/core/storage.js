/**
 * Lokale opslag met foutafhandeling.
 * Als localStorage niet beschikbaar is (privémodus, geblokkeerd, vol) werkt de
 * app gewoon door in het geheugen; de gebruiker krijgt daar een melding van.
 *
 * Alle toegang verloopt via deze module, zodat later eenvoudig een
 * account-backend kan worden toegevoegd (zelfde functies, andere opslag).
 */
const PREFIX = 'dfp:';
const memory = new Map();
let available = null;

export function storageAvailable() {
  if (available !== null) return available;
  try {
    const k = PREFIX + '__test';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    available = true;
  } catch {
    available = false;
  }
  return available;
}

export function read(key, fallback = null) {
  try {
    if (storageAvailable()) {
      const raw = window.localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    }
  } catch {
    /* corrupte data of geen toegang: val terug op geheugen */
  }
  return memory.has(key) ? memory.get(key) : fallback;
}

export function write(key, value) {
  memory.set(key, value);
  try {
    if (storageAvailable()) window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    available = false;
    return false;
  }
}

export function remove(key) {
  memory.delete(key);
  try {
    if (storageAvailable()) window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* negeren */
  }
}
