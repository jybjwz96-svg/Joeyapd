/**
 * Webshops / aanbieders. Een artikel kan per aanbieder een vaste link hebben
 * (items.js → `links: { bol: 'https://www.bol.com/nl/nl/p/...' }`). Zonder vaste
 * link wordt een zoeklink gebouwd met de zoekterm van het artikel.
 *
 * `affiliate` geeft aan of de link via js/core/links.js van tracking wordt voorzien.
 */
export const PROVIDERS = {
  bol: {
    id: 'bol',
    label: 'Bekijk bij Bol.com',
    short: 'Bol.com',
    affiliate: true,
    search: (q) => `https://www.bol.com/nl/nl/s/?searchtext=${encodeURIComponent(q)}`,
  },
  amazon: {
    id: 'amazon',
    label: 'Bekijk bij Amazon',
    short: 'Amazon',
    affiliate: true,
    search: (q) => `https://www.amazon.nl/s?k=${encodeURIComponent(q)}`,
  },
  alternatives: {
    id: 'alternatives',
    label: 'Bekijk alternatieven',
    short: 'Alternatieven',
    affiliate: false,
    search: (q) => `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(q)}`,
  },
  rent: {
    id: 'rent',
    label: 'Zoek verhuur',
    short: 'Verhuur',
    affiliate: false,
    search: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
  },
};

/** Aanbieders die bij elk koopbaar artikel getoond worden, in deze volgorde. */
export const DEFAULT_PROVIDERS = ['bol', 'amazon', 'alternatives'];
