/**
 * Feeststijlen. De stijl beïnvloedt:
 *  - kleurenpalet en sfeerbeelden op de stijlpagina
 *  - zoektermen van decoratie-artikelen (veld `styled` in items.js) via `keyword`
 *  - extra aanbevolen artikelen (`extraItems`) bij het aanmaken of wisselen van stijl
 *  - decoratietips
 */
export const STYLES = [
  {
    id: 'ibiza',
    name: 'Ibiza',
    tagline: 'Wit, naturel en zonsondergang',
    keyword: 'ibiza',
    palette: ['#f4efe6', '#d9c3a5', '#b88b5e', '#6f5a45'],
    color: '#6f5a45',
    extraItems: ['loungeset', 'lampionnen', 'bloemen'],
    tips: [
      'Combineer wit linnen met jute, rotan en droogbloemen zoals pampas.',
      'Laat veel licht en ruimte; kies voor loungehoeken in plaats van rechte rijen.',
      'Warme lichtsnoeren en lantaarns maken de sfeer na zonsondergang af.',
    ],
    inspiration: 'ibiza style feest decoratie',
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    tagline: 'Vrij, warm en natuurlijk',
    keyword: 'boho',
    palette: ['#efe4d6', '#c99a72', '#8c5b3f', '#5d6b4f'],
    color: '#8c5b3f',
    extraItems: ['loungeset', 'bloemen', 'kaarsen'],
    tips: [
      'Mix patronen: kelims, macramé en gehaakte kussens.',
      'Gebruik aardetinten met terracotta en olijfgroen.',
      'Lage tafels met vloerkussens geven een ontspannen gevoel.',
    ],
    inspiration: 'boho feest decoratie',
  },
  {
    id: 'tropical',
    name: 'Tropical',
    tagline: 'Fris, kleurrijk en zomers',
    keyword: 'tropical',
    palette: ['#f7e9c8', '#f29e6d', '#2f8f83', '#1c5249'],
    color: '#1c5249',
    extraItems: ['cocktailset', 'lampionnen'],
    tips: [
      'Grote palmbladeren en ananassen zijn eenvoudige blikvangers.',
      'Kies voor koraal, turquoise en diepgroen.',
      'Serveer drankjes in een dispenser met vers fruit.',
    ],
    inspiration: 'tropical party decoratie',
  },
  {
    id: 'modern',
    name: 'Modern',
    tagline: 'Strak, minimalistisch, met een accent',
    keyword: 'modern',
    palette: ['#f2f2f0', '#c9c6c1', '#3a3a3a', '#b8955a'],
    color: '#3a3a3a',
    extraItems: ['cijferballon', 'statafelrokken'],
    tips: [
      'Houd het palet beperkt: zwart, wit en één metallic accent.',
      'Kies grafische vormen: ronde ballonnen, rechte lijnen, grote cijfers.',
      'Minder is meer: één statement-element per ruimte.',
    ],
    inspiration: 'modern minimalistisch feest decoratie',
  },
  {
    id: 'klassiek',
    name: 'Klassiek',
    tagline: 'Tijdloos, verfijnd en elegant',
    keyword: 'elegant',
    palette: ['#f6f1e7', '#d8c8a8', '#b8955a', '#2b2b3a'],
    color: '#2b2b3a',
    extraItems: ['kaarsen', 'naamkaartjes', 'bloemen'],
    tips: [
      'Wit tafellinnen, kristallen glazen en kaarslicht zijn de basis.',
      'Gebruik goud of messing als accent in bestek en kandelaars.',
      'Een verzorgde tafelschikking met naamkaartjes maakt het af.',
    ],
    inspiration: 'klassiek elegant gedekte tafel',
  },
  {
    id: 'industrieel',
    name: 'Industrieel',
    tagline: 'Stoer, rauw en sfeervol',
    keyword: 'industrieel',
    palette: ['#e7e3dd', '#9a948c', '#4b4743', '#a0643c'],
    color: '#4b4743',
    extraItems: ['prikkabel', 'statafels'],
    tips: [
      'Combineer zwart metaal, beton en hout met warme gloeilampen.',
      'Prikkabels met grote lampen geven direct een loft-sfeer.',
      'Kies donkere servetten en koperen accenten.',
    ],
    inspiration: 'industrieel feest decoratie',
  },
  {
    id: 'landelijk',
    name: 'Landelijk',
    tagline: 'Gezellig, puur en buiten',
    keyword: 'landelijk',
    palette: ['#f3ede1', '#c8b896', '#7f8c62', '#4a5a3a'],
    color: '#4a5a3a',
    extraItems: ['bloemen', 'biersets', 'lampionnen'],
    tips: [
      'Houten tafels, ruitjesstof en veldbloemen in weckpotten.',
      'Hooibalen of bankjes als extra zitplaatsen.',
      'Lichtsnoeren in de bomen voor de avond.',
    ],
    inspiration: 'landelijk tuinfeest decoratie',
  },
];

export const STYLE_BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s]));
