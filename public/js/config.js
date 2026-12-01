/**
 * Centrale instellingen van DeFeestplanner.
 *
 * AFFILIATE-TRACKING
 * Vul hieronder je eigen gegevens in. Laat een waarde leeg ('') en de links
 * werken als gewone links zonder tracking.
 *
 *  - bolSiteId:  je site-ID uit het bol.com Partnerprogramma
 *                (partner.bol.com → Promotiemateriaal → je site-ID, alleen cijfers).
 *  - amazonTag:  je Amazon Associates-tag voor amazon.nl, bijvoorbeeld 'mijnsite-21'.
 *
 * Vaste productlinks per artikel beheer je in js/data/items.js (veld `links`).
 * Aanbieders (welke knoppen er staan en hoe zoeklinks worden opgebouwd) staan
 * in js/data/providers.js.
 */
export const CONFIG = {
  affiliate: {
    bolSiteId: '',
    amazonTag: '',
  },

  /** Endpoint van de Netlify Function voor gedeelde planningen. */
  shareApi: '/api/share',

  /** Hoe vaak (ms) een gedeelde planning op wijzigingen van anderen controleert. */
  sharePollInterval: 12000,

  site: {
    name: 'DeFeestplanner',
    url: 'https://defeestplanner.netlify.app',
  },
};

export const AFFILIATE_DISCLOSURE =
  'Deze website bevat affiliate-links (advertentie). Als je via deze links iets koopt, ontvangen wij mogelijk een kleine commissie. Dit kost jou niets extra.';
