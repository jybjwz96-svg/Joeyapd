/**
 * Sfeerillustraties per concept: fijne goudlijnen op de diepe themakleur.
 * Volledig inline (SVG), dus snel en scherp op elk scherm.
 * Wil je echte foto's gebruiken? Voeg in concepts.js een veld `image` toe;
 * dat wordt dan als achtergrond getoond (zie conceptArt).
 */
const MOTIFS = {
  balloons: `<g><ellipse cx="70" cy="62" rx="20" ry="25"/><path d="M70 87c-3 12 6 18 0 34"/><ellipse cx="110" cy="48" rx="22" ry="27"/><path d="M110 75c4 14-6 22 2 42"/><ellipse cx="146" cy="70" rx="17" ry="21"/><path d="M146 91c-2 10 5 16-1 28"/></g>`,
  stars: `<g><path d="M60 40l6 14 15 1-12 9 4 15-13-8-13 8 4-15-12-9 15-1z"/><path d="M130 70l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z"/><path d="M150 30l3 6 6 1-5 4 2 6-6-3-5 3 1-6-4-4 6-1z"/><circle cx="100" cy="100" r="3"/><circle cx="40" cy="95" r="2"/></g>`,
  sun: `<g><circle cx="100" cy="70" r="24"/><path d="M100 30v-12M100 122v-12M60 70H48M152 70h-12M72 42l-8-8M136 106l-8-8M72 98l-8 8M136 34l-8 8"/><path d="M30 128c25-10 45-10 70 0s45 10 70 0"/></g>`,
  flame: `<g><path d="M100 30c18 22 30 36 30 56a30 30 0 0 1-60 0c0-14 8-22 14-30 2 10 6 14 12 16-4-16 0-28 4-42z"/><path d="M60 122h80M70 122l10-16h40l10 16"/></g>`,
  tree: `<g><path d="M100 22l-34 50h16l-24 34h84l-24-34h16z"/><path d="M100 106v16M88 122h24"/><path d="M100 14l3 6 6 1-5 4 2 6-6-3-6 3 2-6-5-4 6-1z"/><circle cx="86" cy="62" r="3"/><circle cx="114" cy="86" r="3"/><circle cx="92" cy="94" r="3"/></g>`,
  fireworks: `<g><circle cx="80" cy="56" r="3"/><path d="M80 34v12M80 66v12M58 56h12M90 56h12M65 41l8 8M87 63l8 8M65 71l8-8M87 49l8-8"/><circle cx="135" cy="80" r="2"/><path d="M135 64v8M135 88v8M119 80h8M143 80h8M124 69l5 5M141 86l5 5M124 91l5-5M141 74l5-5"/><path d="M80 78c0 20-4 34-10 46M135 96c0 12 2 20 6 28"/></g>`,
  pumpkin: `<g><ellipse cx="100" cy="82" rx="44" ry="34"/><path d="M100 48c-12 10-14 58 0 68M100 48c12 10 14 58 0 68M78 52c-14 14-14 46 0 62M122 52c14 14 14 46 0 62"/><path d="M100 48c0-10 4-16 12-20"/><path d="M84 78l6-8 6 8zM104 78l6-8 6 8zM86 96c8 6 20 6 28 0"/></g>`,
  heart: `<g><path d="M100 118S56 92 56 62a22 22 0 0 1 44-6 22 22 0 0 1 44 6c0 30-44 56-44 56z"/><path d="M100 30v-8M84 34l-4-6M116 34l4-6"/></g>`,
  rings: `<g><circle cx="84" cy="78" r="28"/><circle cx="118" cy="78" r="28"/><path d="M118 44l-6-8h12zM118 36l6 0"/></g>`,
  cap: `<g><path d="M100 40 40 64l60 24 60-24z"/><path d="M68 76v22c18 14 46 14 64 0V76"/><path d="M152 68v30"/><circle cx="152" cy="102" r="4"/></g>`,
  custom: `<g><path d="M100 30c3 16 11 24 27 27-16 3-24 11-27 27-3-16-11-24-27-27 16-3 24-11 27-27z"/><path d="M146 84c2 9 6 13 15 15-9 2-13 6-15 15-2-9-6-13-15-15 9-2 13-6 15-15z"/><path d="M56 88c1.6 7 5 10 12 12-7 1.6-10.4 5-12 12-1.6-7-5-10.4-12-12 7-2 10.4-5 12-12z"/></g>`,
};

export function conceptArt(motif, color, { label = '' } = {}) {
  const m = MOTIFS[motif] || MOTIFS.custom;
  return `<svg class="art" viewBox="0 0 200 140" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="g-${motif}" cx="30%" cy="20%" r="90%">
        <stop offset="0" stop-color="#fff" stop-opacity=".12"/>
        <stop offset="1" stop-color="#000" stop-opacity=".18"/>
      </radialGradient>
    </defs>
    <rect width="200" height="140" fill="${color}"/>
    <rect width="200" height="140" fill="url(#g-${motif})"/>
    <g fill="none" stroke="#d4b47c" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".95">${m}</g>
  </svg>`;
}

/** Sfeerbord voor een stijl: abstracte compositie in het kleurenpalet. */
export function moodBoard(style) {
  const [a, b, c, d] = style.palette;
  return `<svg class="mood" viewBox="0 0 300 180" role="img" aria-label="Sfeerbeeld ${style.name}">
    <rect width="300" height="180" fill="${a}"/>
    <circle cx="70" cy="150" r="90" fill="${b}"/>
    <rect x="160" y="20" width="110" height="140" rx="55" fill="${c}"/>
    <circle cx="215" cy="70" r="26" fill="${a}" opacity=".85"/>
    <path d="M20 40h90" stroke="${d}" stroke-width="2"/>
    <path d="M20 52h60" stroke="${d}" stroke-width="2" opacity=".6"/>
    <circle cx="130" cy="110" r="14" fill="${d}"/>
  </svg>`;
}
