/**
 * Productlinks en affiliate-tracking.
 * Alle externe links krijgen target="_blank" en rel="noopener noreferrer sponsored nofollow"
 * (zie EXTERNAL_REL en js/ui/render.js).
 */
import { CONFIG } from '../config.js';
import { PROVIDERS, DEFAULT_PROVIDERS } from '../data/providers.js';
import { STYLE_BY_ID } from '../data/styles.js';
import { CONCEPT_BY_ID } from '../data/concepts.js';

export const EXTERNAL_REL = 'noopener noreferrer sponsored nofollow';

/** Voegt tracking toe als die in config.js is ingesteld; anders ongewijzigd. */
export function withAffiliate(providerId, url, cfg = CONFIG.affiliate) {
  try {
    if (providerId === 'bol' && cfg.bolSiteId) {
      const siteId = String(cfg.bolSiteId).replace(/\D/g, '');
      if (!siteId) return url;
      return `https://partner.bol.com/click/click?p=2&t=url&s=${siteId}&f=TXL&url=${encodeURIComponent(url)}&name=defeestplanner`;
    }
    if (providerId === 'amazon' && cfg.amazonTag) {
      const u = new URL(url);
      u.searchParams.set('tag', String(cfg.amazonTag).trim());
      return u.toString();
    }
  } catch {
    /* ongeldige URL: gewone link teruggeven */
  }
  return url;
}

/** Bouwt de zoekterm voor een artikel binnen een feest (thema + stijl). */
export function searchTerm(def, party) {
  const concept = party.conceptId ? CONCEPT_BY_ID[party.conceptId] : null;
  const style = STYLE_BY_ID[party.styleId];
  let q = def.search || def.name;
  const theme = concept ? concept.searchTheme : 'feest';
  q = q.includes('{thema}') ? q.replace('{thema}', theme) : q;
  if (def.styled && style && !q.toLowerCase().includes(style.keyword)) q = `${q} ${style.keyword}`;
  return q.replace(/\s+/g, ' ').trim();
}

/**
 * Geeft de links voor een artikel. Artikelen zonder aankoop (buyable: false)
 * krijgen alleen eventueel een verhuur/boeken-zoeklink.
 */
export function linksFor(def, party, status) {
  const links = [];
  const q = searchTerm(def, party);
  if (def.buyable !== false) {
    for (const id of DEFAULT_PROVIDERS) {
      const prov = PROVIDERS[id];
      const fixed = def.links && def.links[id];
      const raw = fixed || prov.search(q);
      links.push({
        provider: id,
        label: prov.label,
        short: prov.short,
        href: prov.affiliate ? withAffiliate(id, raw) : raw,
        affiliate: prov.affiliate,
      });
    }
  }
  if (def.rentable && (status === 'rent' || def.buyable === false)) {
    const loc = (party.location || '').trim();
    const rq = `${def.rentSearch || def.name + ' huren'}${loc ? ' ' + loc : ''}`;
    links.push({ provider: 'rent', label: def.buyable === false ? 'Zoek aanbieders' : 'Zoek verhuur in de buurt', short: 'Verhuur', href: PROVIDERS.rent.search(rq), affiliate: false });
  }
  return links;
}

export function inspirationLink(query) {
  return `https://nl.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`;
}
