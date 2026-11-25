/* Puabi theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/* Home page helpers: ring size converter and gift tabs. No dependencies. */

// Pure helper, kept separate so it is easy to check: returns the row whose circumference is closest,
// or null when the measurement is more than 2 mm outside the chart.
export const closestSize = (rows, circumference) => {
  let best = null;
  rows.forEach((row) => {
    const diff = Math.abs(row.circ - circumference);
    if (!best || diff < best.diff) best = { row, diff };
  });
  return best && best.diff <= 2 ? best.row : null;
};

class ClRingSizer extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('[data-cl-ring-input]');
    this.mode = this.querySelector('[data-cl-ring-mode]');
    this.result = this.querySelector('[data-cl-ring-result]');
    // The chart sits next to the tool inside the drawer.
    this.rows = [...(this.closest('dialog') || document).querySelectorAll('[data-cl-ring-row]')];
    this.input?.addEventListener('input', () => this.update());
    this.mode?.addEventListener('change', () => this.update());
  }

  update() {
    const value = parseFloat(String(this.input.value).replace(',', '.'));
    this.rows.forEach((tr) => tr.removeAttribute('aria-current'));
    if (!value) {
      this.result.textContent = this.dataset.prompt;
      return;
    }
    const circumference = this.mode?.value === 'diameter' ? value * Math.PI : value;
    const data = this.rows.map((tr) => ({ tr, circ: parseFloat(tr.dataset.circ) })).filter((r) => r.circ);
    const match = closestSize(data, circumference);
    if (!match) {
      this.result.textContent = this.dataset.outside;
      return;
    }
    const { us, uk, eu } = match.tr.dataset;
    match.tr.setAttribute('aria-current', 'true');
    this.result.textContent = this.dataset.result.replace('[us]', us).replace('[uk]', uk).replace('[eu]', eu);
  }
}

class ClTabs extends HTMLElement {
  connectedCallback() {
    this.tabs = [...this.querySelectorAll('[role="tab"]')];
    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => this.select(tab));
      tab.addEventListener('keydown', (event) => this.key(event, tab));
    });
  }

  select(tab, focus = false) {
    this.tabs.forEach((other) => {
      const active = other === tab;
      other.setAttribute('aria-selected', String(active));
      other.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('is-active', active);
    });
    if (focus) tab.focus();
  }

  key(event, tab) {
    const rtl = getComputedStyle(this).direction === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    const index = this.tabs.indexOf(tab);
    let next = null;
    if (event.key === forward) next = this.tabs[(index + 1) % this.tabs.length];
    if (event.key === back) next = this.tabs[(index - 1 + this.tabs.length) % this.tabs.length];
    if (event.key === 'Home') next = this.tabs[0];
    if (event.key === 'End') next = this.tabs[this.tabs.length - 1];
    if (next) {
      event.preventDefault();
      this.select(next, true);
    }
  }
}

if (!customElements.get('cl-ring-sizer')) customElements.define('cl-ring-sizer', ClRingSizer);
if (!customElements.get('cl-tabs')) customElements.define('cl-tabs', ClTabs);
