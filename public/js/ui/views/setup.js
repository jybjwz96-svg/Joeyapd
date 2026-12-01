/** Startformulieren: concept instellen of eigen feest samenstellen. */
import { CONCEPT_BY_ID } from '../../data/concepts.js';
import { CATEGORIES } from '../../data/categories.js';
import { ITEMS } from '../../data/items.js';

import { createParty, normalizeName } from '../../core/party.js';
import { analyzeIdea } from '../../core/idea.js';
import { saveParty } from '../../core/store.js';
import { conceptArt } from '../art.js';
import { stylePicker } from '../components.js';
import { icon } from '../icons.js';
import { esc, toast } from '../dom.js';

const today = () => new Date().toISOString().slice(0, 10);

function basicFields(defaults) {
  return `
  <div class="form-grid">
    <div class="field span-2"><label for="f-name">Naam van je feest</label>
      <input id="f-name" name="name" required maxlength="80" value="${esc(defaults.name)}" autocomplete="off"></div>
    <div class="field"><label for="f-guests">Aantal gasten</label>
      <input id="f-guests" name="guests" type="number" inputmode="numeric" min="1" max="2000" required value="${defaults.guests}">
      <p class="hint">Hiermee berekenen we alle aantallen.</p></div>
    <div class="field"><label for="f-date">Datum <span class="opt">(optioneel)</span></label>
      <input id="f-date" name="date" type="date" min="${today()}" value="${esc(defaults.date || '')}">
      <p class="hint">Voor een planning met exacte data.</p></div>
    <div class="field"><label for="f-time">Begintijd <span class="opt">(optioneel)</span></label>
      <input id="f-time" name="time" type="time" value=""></div>
    <div class="field"><label for="f-location">Locatie <span class="opt">(optioneel)</span></label>
      <input id="f-location" name="location" maxlength="120" placeholder="Bijv. thuis in Utrecht" autocomplete="off"></div>
  </div>`;
}

function readBasics(fd) {
  const guests = Math.round(Number(fd.get('guests')));
  const errors = [];
  if (!String(fd.get('name') || '').trim()) errors.push('Geef je feest een naam.');
  if (!Number.isFinite(guests) || guests < 1 || guests > 2000) errors.push('Vul een aantal gasten in tussen 1 en 2000.');
  return {
    errors,
    data: {
      name: String(fd.get('name') || '').trim(),
      guests,
      date: String(fd.get('date') || ''),
      time: String(fd.get('time') || ''),
      location: String(fd.get('location') || '').trim(),
      styleId: String(fd.get('style') || 'modern'),
    },
  };
}

function showErrors(form, errors) {
  const box = form.querySelector('.form-errors');
  box.innerHTML = errors.length ? `<ul>${errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : '';
  if (errors.length) box.focus();
}

export function conceptSetupView(root, { id }, nav) {
  const c = CONCEPT_BY_ID[id];
  if (!c) {
    root.innerHTML = `<section class="wrap section page-top"><h1>Concept niet gevonden</h1><a class="btn" href="#/">Terug naar start</a></section>`;
    return;
  }
  const count = c.items.filter((e) => !Array.isArray(e) || e[1] !== 'optioneel').length;
  root.innerHTML = `
  <div style="--brand:${c.color}">
    <section class="band">
      <div class="wrap band-inner">
        <div class="band-text">
          <a class="back" href="#/">${icon('back')} Alle concepten</a>
          <p class="kicker">Concept</p>
          <h1>${esc(c.name)}</h1>
          <p class="lead">${esc(c.description)}</p>
          <p class="band-meta">${icon('list')} ${count} artikelen klaar · ${icon('calendar')} planning inbegrepen</p>
        </div>
        <div class="band-art">${conceptArt(c.motif, c.color, { label: c.name })}</div>
      </div>
    </section>
    <section class="wrap section narrow">
      <form class="card-form" novalidate>
        <h2>Een paar gegevens</h2>
        <p class="muted">Alles is later nog aan te passen.</p>
        <div class="form-errors" tabindex="-1" role="alert"></div>
        ${basicFields({ name: c.name, guests: c.guests })}
        ${stylePicker('style', c.style)}
        <div class="form-actions"><button class="btn primary lg" type="submit">Maak mijn planning ${icon('arrow')}</button></div>
      </form>
    </section>
  </div>`;

  root.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { errors, data } = readBasics(new FormData(e.target));
    showErrors(e.target, errors);
    if (errors.length) return;
    const party = createParty({ conceptId: c.id, ...data });
    saveParty(party);
    toast('Je planning staat klaar. Vink af wat je nodig hebt!', 'success');
    nav(`#/feest/${party.id}`);
  });
}

export function customSetupView(root, params, nav) {
  const customItems = [];
  root.innerHTML = `
  <div style="--brand:#2a3440">
    <section class="band">
      <div class="wrap band-inner">
        <div class="band-text">
          <a class="back" href="#/">${icon('back')} Terug</a>
          <p class="kicker">Eigen feest</p>
          <h1>Stel je feest samen</h1>
          <p class="lead">Kies de onderdelen die je nodig hebt, voeg eigen artikelen toe of beschrijf je idee. Wij maken er een checklist van.</p>
        </div>
        <div class="band-art">${conceptArt('custom', '#2a3440', { label: 'Eigen feest' })}</div>
      </div>
    </section>
    <section class="wrap section narrow">
      <form class="card-form" novalidate>
        <div class="form-errors" tabindex="-1" role="alert"></div>
        <h2>1. De basis</h2>
        ${basicFields({ name: '', guests: 20 })}

        <h2>2. Je feestidee <span class="opt">(optioneel)</span></h2>
        <div class="field"><label for="f-idea">Beschrijf je feest in je eigen woorden</label>
          <textarea id="f-idea" name="idea" rows="4" maxlength="2000" placeholder="Bijv.: Tuinfeest voor mijn 40e met 50 gasten, bbq, dansen tot laat en een boho sfeer."></textarea>
          <p class="hint">We herkennen onderdelen zoals bbq, buiten, dansen, aantal gasten en stijl, en zetten de juiste artikelen klaar.</p></div>
        <div class="idea-result" aria-live="polite"></div>

        <h2>3. Feeststijl</h2>
        ${stylePicker('style', 'modern')}

        <h2>4. Wat moet er geregeld worden?</h2>
        <fieldset class="cat-picker"><legend class="sr-only">Categorieën</legend>
          ${CATEGORIES.map((cat) => `<label class="chip-check"><input type="checkbox" name="cat" value="${cat.id}" ${['decoratie', 'catering', 'servies', 'dranken', 'muziek', 'praktisch'].includes(cat.id) ? 'checked' : ''}><span>${icon(cat.icon)} ${esc(cat.name)}</span></label>`).join('')}
        </fieldset>

        <h2>5. Eigen artikelen <span class="opt">(optioneel)</span></h2>
        <div class="add-row">
          <div class="field grow"><label for="ci-name">Artikel</label><input id="ci-name" maxlength="80" list="ci-list" placeholder="Bijv. springkussen" autocomplete="off">
            <datalist id="ci-list">${ITEMS.map((i) => `<option value="${esc(i.name)}">`).join('')}</datalist></div>
          <div class="field small"><label for="ci-qty">Aantal</label><input id="ci-qty" type="number" min="1" max="10000" value="1" inputmode="numeric"></div>
          <div class="field"><label for="ci-cat">Categorie</label><select id="ci-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
          <button type="button" class="btn" data-act="add-custom">${icon('plus')} Toevoegen</button>
        </div>
        <ul class="custom-list" aria-live="polite"></ul>

        <div class="form-actions"><button class="btn primary lg" type="submit">Maak mijn planning ${icon('arrow')}</button></div>
      </form>
    </section>
  </div>`;

  const form = root.querySelector('form');
  const ideaBox = root.querySelector('.idea-result');
  const list = root.querySelector('.custom-list');
  let lastIdea = { itemKeys: [], notes: [] };

  const drawCustom = () => {
    list.innerHTML = customItems.map((c, i) => `<li><span>${c.qty}× ${esc(c.name)} <small class="muted">${esc(CATEGORIES.find((x) => x.id === c.cat)?.name || '')}</small></span><button type="button" class="icon-btn subtle" data-act="rm-custom" data-i="${i}" aria-label="Verwijder ${esc(c.name)}">${icon('trash')}</button></li>`).join('');
  };

  let ideaTimer;
  form.idea.addEventListener('input', () => {
    clearTimeout(ideaTimer);
    ideaTimer = setTimeout(() => {
      lastIdea = analyzeIdea(form.idea.value);
      if (!form.idea.value.trim()) { ideaBox.innerHTML = ''; return; }
      if (lastIdea.guests) form.guests.value = lastIdea.guests;
      if (lastIdea.styleId) { const r = form.querySelector(`input[name="style"][value="${lastIdea.styleId}"]`); if (r) r.checked = true; }
      for (const cat of lastIdea.categories) { const cb = form.querySelector(`input[name="cat"][value="${cat}"]`); if (cb) cb.checked = true; }
      ideaBox.innerHTML = `<div class="notice">${icon('idea')}<div><strong>${lastIdea.itemKeys.length} artikelen herkend</strong>${lastIdea.notes.length ? `<ul>${lastIdea.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div></div>`;
    }, 350);
  });

  root.addEventListener('click', (e) => {
    const add = e.target.closest('[data-act="add-custom"]');
    if (add) {
      const name = root.querySelector('#ci-name').value.trim();
      const qty = Math.max(1, Math.round(Number(root.querySelector('#ci-qty').value) || 1));
      const cat = root.querySelector('#ci-cat').value;
      if (!name) { toast('Vul eerst een artikelnaam in.'); root.querySelector('#ci-name').focus(); return; }
      if (customItems.some((c) => normalizeName(c.name) === normalizeName(name))) { toast('Dit artikel staat al in je lijst.'); return; }
      const lib = ITEMS.find((i) => normalizeName(i.name) === normalizeName(name));
      customItems.push({ name, qty, cat: lib ? lib.cat : cat, libKey: lib?.key });
      root.querySelector('#ci-name').value = '';
      root.querySelector('#ci-qty').value = 1;
      drawCustom();
      root.querySelector('#ci-name').focus();
    }
    const rm = e.target.closest('[data-act="rm-custom"]');
    if (rm) { customItems.splice(Number(rm.dataset.i), 1); drawCustom(); }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const { errors, data } = readBasics(fd);
    if (!data.name) data.name = 'Mijn feest';
    const realErrors = errors.filter((x) => !x.startsWith('Geef'));
    const categories = fd.getAll('cat');
    if (!categories.length && !customItems.length && !lastIdea.itemKeys.length) realErrors.push('Kies minstens één categorie, voeg een artikel toe of beschrijf je idee.');
    showErrors(form, realErrors);
    if (realErrors.length) return;
    const idea = analyzeIdea(String(fd.get('idea') || ''));
    const libKeys = customItems.filter((c) => c.libKey).map((c) => c.libKey);
    const party = createParty({
      ...data,
      idea: String(fd.get('idea') || ''),
      categories,
      itemKeys: [...idea.itemKeys, ...libKeys],
      customItems: customItems.filter((c) => !c.libKey),
    });
    saveParty(party);
    toast('Je eigen feest staat klaar!', 'success');
    nav(`#/feest/${party.id}`);
  });
}

