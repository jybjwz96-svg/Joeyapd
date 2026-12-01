import { CONCEPTS } from '../../data/concepts.js';
import { conceptTile, partyCard } from '../components.js';
import { listParties, deleteParty, subscribe } from '../../core/store.js';
import { icon } from '../icons.js';
import { esc, toast } from '../dom.js';

export function homeView(root) {
  const draw = () => {
    const parties = listParties();
    root.innerHTML = `
    <section class="hero">
      <div class="wrap hero-inner">
        <p class="kicker">Jouw persoonlijke feestassistent</p>
        <h1>Plan je feest <em>met stijl</em>, punt voor punt.</h1>
        <p class="lead">Kies een concept of stel je eigen feest samen. Je krijgt direct een complete checklist met berekende aantallen, een planning en de juiste producten, zonder gedoe.</p>
        <div class="hero-cta">
          <a class="btn primary" href="#concepten">Kies een concept ${icon('arrow')}</a>
          <a class="btn ghost" href="#/nieuw">Stel je eigen feest samen</a>
        </div>
        <ul class="hero-points">
          <li>${icon('check')} Geen account nodig</li>
          <li>${icon('check')} Aantallen per gast berekend</li>
          <li>${icon('check')} Samen plannen via een deelbare link</li>
        </ul>
      </div>
    </section>

    ${parties.length ? `
    <section class="wrap section" aria-labelledby="mijn-feesten">
      <div class="section-head"><h2 id="mijn-feesten">Verder met plannen</h2><a href="#/feesten" class="link">Alle feesten</a></div>
      <div class="party-grid">${parties.slice(0, 3).map(partyCard).join('')}</div>
    </section>` : ''}

    <section class="wrap section" id="concepten" aria-labelledby="concepten-titel" tabindex="-1">
      <div class="section-head"><div><p class="kicker">Kant-en-klaar</p><h2 id="concepten-titel">Kies je feest</h2></div>
      <p class="muted">Tien concepten met een complete, aanpasbare checklist.</p></div>
      <div class="concept-grid">${CONCEPTS.map(conceptTile).join('')}
        <a class="concept concept-custom" href="#/nieuw">
          <div class="concept-body"><span class="plus">${icon('plus')}</span><h3>Eigen feest</h3><p>Stel zelf samen of beschrijf je idee</p></div>
        </a>
      </div>
    </section>

    <section class="wrap section how" aria-labelledby="hoe">
      <h2 id="hoe" class="center">Zo werkt het</h2>
      <ol class="steps">
        <li><span class="step-n">1</span><h3>Kies je feest</h3><p>Een concept of je eigen idee, met het aantal gasten, de datum en je stijl.</p></li>
        <li><span class="step-n">2</span><h3>Streep af</h3><p>Vink aan wat je nodig hebt, wat je al hebt en wat je wilt kopen of huren.</p></li>
        <li><span class="step-n">3</span><h3>Regel het</h3><p>Volg de planning, vind producten bij webshops en deel de lijst met je helpers.</p></li>
      </ol>
    </section>`;
  };
  draw();

  root.addEventListener('click', (e) => {
    const del = e.target.closest('[data-act="delete-party"]');
    if (del) {
      const p = listParties().find((x) => x.id === del.dataset.id);
      if (p && confirm(`Weet je zeker dat je "${p.name}" wilt verwijderen? Dit kan niet ongedaan worden gemaakt.`)) {
        deleteParty(p.id);
        toast(`"${p.name}" is verwijderd.`);
      }
    }
  });
  const unsub = subscribe((id, src) => src === 'delete' && draw());
  return () => unsub();
}

export function partiesView(root) {
  const draw = () => {
    const parties = listParties();
    root.innerHTML = `<section class="wrap section page-top">
      <div class="section-head"><div><p class="kicker">Overzicht</p><h1>Mijn feesten</h1></div>
      <a class="btn primary" href="#/">${icon('plus')} Nieuw feest</a></div>
      ${parties.length ? `<div class="party-grid">${parties.map(partyCard).join('')}</div>` : `<div class="empty"><p>Je hebt nog geen feesten gepland.</p><a class="btn primary" href="#/">Begin met plannen</a></div>`}
      <p class="small muted">Je planningen worden automatisch op dit apparaat bewaard. Deel een planning om hem ook op andere apparaten te openen.</p>
    </section>`;
  };
  draw();
  root.addEventListener('click', (e) => {
    const del = e.target.closest('[data-act="delete-party"]');
    if (del) {
      const p = listParties().find((x) => x.id === del.dataset.id);
      if (p && confirm(`Weet je zeker dat je "${esc(p.name)}" wilt verwijderen?`)) {
        deleteParty(p.id);
        toast('Feest verwijderd.');
      }
    }
  });
  const unsub = subscribe((id, src) => src === 'delete' && draw());
  return () => unsub();
}
