/* Puabi theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  The navigator menu. Imported on first interaction with a menu trigger.
*/

/* ---------- Navigator: columns that open level by level ---------- */
class ClNavigator extends HTMLElement {
  connectedCallback() {
    this.dialog = this.closest('dialog');
    if (this.dataset.mode === 'cabinet') {
      this.cabinet();
      return;
    }
    this.addEventListener('click', (event) => {
      const trigger = event.target.closest('.cl-nav__root [aria-controls]');
      if (trigger) this.show(trigger.getAttribute('aria-controls'), true);
      if (event.target.closest('[data-cl-back]')) this.back();
    });
    this.dialog?.addEventListener('cl:open', (event) => {
      const panel = event.detail?.opener?.dataset.clPanel;
      const wide = window.matchMedia('(min-width: 750px)').matches;
      const first = this.querySelector('.cl-nav__root [aria-controls]');
      if (panel) this.show(panel, true);
      else if (wide && first) this.show(first.getAttribute('aria-controls'), false);
      else this.back(false);
    });
  }

  show(id, moveFocus) {
    this.querySelectorAll('.cl-nav__root [aria-controls]').forEach((button) => {
      const active = button.getAttribute('aria-controls') === id;
      button.setAttribute('aria-expanded', String(active));
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
    const panel = document.getElementById(id);
    if (moveFocus && panel) {
      const narrow = window.matchMedia('(max-width: 749px)').matches;
      (narrow ? panel.querySelector('[data-cl-back]') : panel.querySelector('a'))?.focus({ preventScroll: true });
    }
  }

  /* The treasury cabinet: drawers that open in place, one at a time. */
  cabinet() {
    const pulls = () => [...this.querySelectorAll('.pb-cab__pull[aria-controls]')];
    const setOpen = (id) => {
      pulls().forEach((pull) => {
        const open = pull.getAttribute('aria-controls') === id;
        pull.setAttribute('aria-expanded', String(open));
        pull.closest('.pb-cab__drawer')?.classList.toggle('is-open', open);
        const tray = document.getElementById(pull.getAttribute('aria-controls'));
        if (tray) tray.hidden = !open;
      });
    };
    this.addEventListener('click', (event) => {
      const pull = event.target.closest('.pb-cab__pull[aria-controls]');
      if (!pull) return;
      setOpen(pull.getAttribute('aria-expanded') === 'true' ? null : pull.getAttribute('aria-controls'));
    });
    this.dialog?.addEventListener('cl:open', (event) => {
      const panel = event.detail?.opener?.dataset.clPanel;
      const first = pulls()[0];
      setOpen(panel || (first ? first.getAttribute('aria-controls') : null));
      if (panel) this.querySelector(`[aria-controls="${panel}"]`)?.focus({ preventScroll: true });
    });
  }

  back(moveFocus = true) {
    const open = this.querySelector('.cl-nav__root [aria-expanded="true"]');
    this.querySelectorAll('.cl-nav__panel').forEach((panel) => { panel.hidden = true; });
    this.querySelectorAll('.cl-nav__root [aria-controls]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    if (moveFocus) open?.focus();
  }
}
if (!customElements.get('cl-navigator')) customElements.define('cl-navigator', ClNavigator);
