import { esc } from './dom.js';
import { icon } from './icons.js';
import { conceptArt } from './art.js';
import { STYLES, STYLE_BY_ID } from '../data/styles.js';
import { CONCEPT_BY_ID, CUSTOM_COLOR } from '../data/concepts.js';
import { stats, formatDate, daysUntil } from '../core/party.js';

export function partyColor(party) {
  const c = party.conceptId && CONCEPT_BY_ID[party.conceptId];
  if (c) return c.color;
  return STYLE_BY_ID[party.styleId]?.color || CUSTOM_COLOR;
}

export function partyMotif(party) {
  return (party.conceptId && CONCEPT_BY_ID[party.conceptId]?.motif) || 'custom';
}

export function progressBar(pct, label) {
  return `<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(label || 'Voortgang')}"><span style="width:${pct}%"></span></div>`;
}

export function conceptTile(c) {
  const visual = c.image
    ? `<img src="${esc(c.image)}" alt="" loading="lazy" width="400" height="280">`
    : conceptArt(c.motif, c.color, { label: '' });
  return `<a class="concept" href="#/start/${c.id}" style="--brand:${c.color}">
    <div class="concept-art">${visual}</div>
    <div class="concept-body"><h3>${esc(c.name)}</h3><p>${esc(c.tagline)}</p></div>
  </a>`;
}

export function partyCard(p) {
  const s = stats(p);
  const d = daysUntil(p);
  const when = p.date ? formatDate(p.date, { day: 'numeric', month: 'long', year: 'numeric' }) : 'Geen datum';
  const count = d === null ? '' : d > 0 ? `nog ${d} ${d === 1 ? 'dag' : 'dagen'}` : d === 0 ? 'vandaag!' : 'geweest';
  return `<article class="party-card" style="--brand:${partyColor(p)}">
    <a class="party-card-link" href="#/feest/${esc(p.id)}">
      <div class="party-card-art">${conceptArt(partyMotif(p), partyColor(p))}</div>
      <div class="party-card-body">
        <h3>${esc(p.name)}</h3>
        <p class="meta">${icon('calendar')} ${esc(when)}${count ? ` · ${esc(count)}` : ''}</p>
        <p class="meta">${icon('users')} ${p.guests} gasten${p.shareId ? ` · ${icon('share')} gedeeld` : ''}</p>
        ${progressBar(s.progress, `Voortgang ${p.name}`)}
        <p class="small">${s.progress}% klaar · ${s.done} van ${s.needed} artikelen geregeld</p>
      </div>
    </a>
    <button type="button" class="icon-btn subtle" data-act="delete-party" data-id="${esc(p.id)}" aria-label="Verwijder ${esc(p.name)}">${icon('trash')}</button>
  </article>`;
}

export function stylePicker(name, current) {
  return `<fieldset class="style-picker"><legend>Feeststijl</legend><div class="style-grid">
    ${STYLES.map((s) => `<label class="style-opt">
      <input type="radio" name="${name}" value="${s.id}" ${s.id === current ? 'checked' : ''}>
      <span class="style-card">
        <span class="swatches">${s.palette.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
        <strong>${esc(s.name)}</strong><small>${esc(s.tagline)}</small>
      </span>
    </label>`).join('')}
  </div></fieldset>`;
}

export function field(label, input, hint = '') {
  return `<div class="field"><label>${esc(label)}${input}</label>${hint ? `<p class="hint">${esc(hint)}</p>` : ''}</div>`;
}
