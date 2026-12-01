/** Kleine DOM-hulpjes: escaping, meldingen, dialogen en focusherstel. */

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Vervangt de inhoud van `el` en zet de focus terug op hetzelfde element (op id). */
export function renderInto(el, html) {
  const active = document.activeElement;
  const focusId = active && el.contains(active) ? active.id : null;
  const selStart = focusId && 'selectionStart' in active ? active.selectionStart : null;
  el.innerHTML = html;
  if (focusId) {
    const again = document.getElementById(focusId);
    if (again) {
      again.focus({ preventScroll: true });
      if (selStart !== null && 'setSelectionRange' in again) {
        try { again.setSelectionRange(selStart, selStart); } catch { /* niet elk veld */ }
      }
    }
  }
}

let toastTimer;
export function toast(message, kind = 'info') {
  let el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.dataset.kind = kind;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
}

/**
 * Opent een modale dialoog (native <dialog>). `build(dialogEl)` vult de inhoud;
 * formulieren met method="dialog" sluiten de dialoog.
 */
export function openDialog(html, { onSubmit, onOpen, label = 'Dialoog' } = {}) {
  const dlg = document.createElement('dialog');
  dlg.className = 'dialog';
  dlg.setAttribute('aria-label', label);
  dlg.innerHTML = `<button type="button" class="dialog-close" data-close aria-label="Sluiten">×</button>${html}`;
  document.body.appendChild(dlg);
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });
  dlg.addEventListener('close', () => dlg.remove());
  const form = dlg.querySelector('form');
  if (form && onSubmit) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const keep = onSubmit(new FormData(form), form, dlg);
      if (keep !== false) dlg.close();
    });
  }
  dlg.showModal();
  onOpen && onOpen(dlg);
  return dlg;
}

export function download(filename, content, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const slug = (s) => String(s || 'feest').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'feest';
