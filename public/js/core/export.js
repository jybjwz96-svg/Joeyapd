/** Exports: printbare documenten, CSV en agenda (.ics). Alleen geselecteerde artikelen en relevante taken. */
import { resolveItems, groupByCategory, STATUS_LABELS, PRIORITY_LABELS, PHASES, phaseOf, taskDate, formatDate, relativeLabel } from './party.js';
import { formatNumber } from './calc.js';
import { CONCEPT_BY_ID } from '../data/concepts.js';
import { STYLE_BY_ID } from '../data/styles.js';
import { esc } from '../ui/dom.js';

const qtyText = (i) => `${formatNumber(i.q.qty)} ${i.q.unit}`;

function header(party, title) {
  const concept = party.conceptId ? CONCEPT_BY_ID[party.conceptId] : null;
  const style = STYLE_BY_ID[party.styleId];
  const bits = [
    party.date ? formatDate(party.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (party.time ? ` · ${party.time}` : '') : 'Datum nog niet bepaald',
    `${party.guests} gasten`,
    party.location,
    concept ? concept.name : 'Eigen feest',
    style ? `Stijl: ${style.name}` : '',
  ].filter(Boolean);
  return `<header class="pr-head"><p class="pr-kicker">DeFeestplanner · ${esc(title)}</p><h1>${esc(party.name)}</h1><p>${bits.map(esc).join(' · ')}</p></header>`;
}

function checklistSection(party, filter) {
  const list = resolveItems(party).filter((i) => i.selected).filter(filter || (() => true));
  if (!list.length) return '<p class="pr-empty">Geen artikelen in deze lijst.</p>';
  return groupByCategory(list).map((g) => `
    <section class="pr-sec"><h2>${esc(g.cat.name)}</h2>
      <table><thead><tr><th class="pr-box"></th><th>Artikel</th><th>Aantal</th><th>Status</th><th>Prioriteit</th></tr></thead><tbody>
      ${g.items.map((i) => `<tr class="${i.state.done ? 'is-done' : ''}"><td class="pr-box">${i.state.done ? '☑' : '☐'}</td><td>${esc(i.def.name)}${i.state.assignee ? ` <em>(${esc(i.state.assignee)})</em>` : ''}${i.state.note ? `<br><small>${esc(i.state.note)}</small>` : ''}</td><td>${esc(qtyText(i))}</td><td>${esc(STATUS_LABELS[i.state.status])}</td><td>${esc(PRIORITY_LABELS[i.priority])}</td></tr>`).join('')}
      </tbody></table></section>`).join('');
}

function shoppingSection(party) {
  const list = resolveItems(party).filter((i) => i.selected && !i.state.done && (i.state.status === 'buy' || i.state.status === 'todo') && i.def.buyable !== false);
  const rent = resolveItems(party).filter((i) => i.selected && !i.state.done && i.state.status === 'rent');
  let html = '';
  html += list.length
    ? groupByCategory(list).map((g) => `<section class="pr-sec"><h2>${esc(g.cat.name)}</h2><ul class="pr-list">${g.items.map((i) => `<li><span class="pr-box">☐</span> <strong>${esc(qtyText(i))}</strong> ${esc(i.def.name)}${i.state.status === 'todo' ? ' <small>(nog beslissen: kopen of huren)</small>' : ''}</li>`).join('')}</ul></section>`).join('')
    : '<p class="pr-empty">Er hoeft niets meer gekocht te worden.</p>';
  if (rent.length) html += `<section class="pr-sec"><h2>Te huren</h2><ul class="pr-list">${rent.map((i) => `<li><span class="pr-box">☐</span> <strong>${esc(qtyText(i))}</strong> ${esc(i.def.name)}</li>`).join('')}</ul></section>`;
  return html;
}

function planningSection(party) {
  const tasks = [...party.tasks].sort((a, b) => a.offset - b.offset);
  if (!tasks.length) return '<p class="pr-empty">Nog geen taken.</p>';
  return PHASES.map((ph) => {
    const ts = tasks.filter((t) => phaseOf(t.offset).id === ph.id);
    if (!ts.length) return '';
    return `<section class="pr-sec"><h2>${esc(ph.label)}</h2><ul class="pr-list">${ts.map((t) => {
      const d = taskDate(party, t.offset);
      return `<li class="${t.done ? 'is-done' : ''}"><span class="pr-box">${t.done ? '☑' : '☐'}</span> ${esc(t.title)} <small>· ${esc(d ? formatDate(d) : relativeLabel(t.offset))}${t.assignee ? ` · ${esc(t.assignee)}` : ''}</small></li>`;
    }).join('')}</ul></section>`;
  }).join('');
}

/** @param {'checklist'|'shopping'|'planning'|'all'} type */
export function printDocument(party, type) {
  const titles = { checklist: 'Checklist', shopping: 'Boodschappenlijst', planning: 'Planning', all: 'Complete planning' };
  let body = header(party, titles[type]);
  if (type === 'checklist' || type === 'all') body += (type === 'all' ? '<h2 class="pr-part">Checklist</h2>' : '') + checklistSection(party);
  if (type === 'shopping' || type === 'all') body += (type === 'all' ? '<h2 class="pr-part">Boodschappen- en huurlijst</h2>' : '') + shoppingSection(party);
  if (type === 'planning' || type === 'all') body += (type === 'all' ? '<h2 class="pr-part">Planning</h2>' : '') + planningSection(party);
  body += `<footer class="pr-foot">Gemaakt met DeFeestplanner · defeestplanner.netlify.app</footer>`;
  return body;
}

const csvCell = (v) => {
  const s = String(v ?? '');
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (rows) => '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n');

export function tasksCsv(party) {
  const rows = [['Taak', 'Wanneer', 'Datum', 'Afgerond', 'Wie']];
  for (const t of [...party.tasks].sort((a, b) => a.offset - b.offset)) {
    const d = taskDate(party, t.offset);
    rows.push([t.title, relativeLabel(t.offset), d ? d.toISOString().slice(0, 10) : '', t.done ? 'ja' : 'nee', t.assignee || '']);
  }
  return csv(rows);
}

export function checklistCsv(party) {
  const rows = [['Categorie', 'Artikel', 'Aantal', 'Eenheid', 'Status', 'Prioriteit', 'Geregeld', 'Wie', 'Notitie']];
  for (const g of groupByCategory(resolveItems(party).filter((i) => i.selected))) {
    for (const i of g.items) rows.push([g.cat.name, i.def.name, formatNumber(i.q.qty), i.q.unit, STATUS_LABELS[i.state.status], PRIORITY_LABELS[i.priority], i.state.done ? 'ja' : 'nee', i.state.assignee || '', i.state.note || '']);
  }
  return csv(rows);
}

/** Agenda-bestand met alle open taken als hele-dag-afspraken. Vereist een feestdatum. */
export function tasksIcs(party) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const fold = (s) => s.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DeFeestplanner//NL', 'CALSCALE:GREGORIAN'];
  for (const t of party.tasks.filter((x) => !x.done)) {
    const d = taskDate(party, t.offset);
    if (!d) continue;
    const end = new Date(d);
    end.setDate(end.getDate() + 1);
    lines.push('BEGIN:VEVENT', `UID:${party.id}-${t.id}@defeestplanner`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(end)}`, `SUMMARY:${fold(t.title)} (${fold(party.name)})`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
