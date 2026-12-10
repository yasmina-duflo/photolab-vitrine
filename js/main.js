const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');

function setMenu(open, returnFocus = false) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  const label = toggle.querySelector('.sr-only');
  if (label) label.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
  if (!open && returnFocus) toggle.focus();
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false, true);
  });
}

const filters = document.querySelectorAll('[data-filter]');
const grid = document.querySelector('.product-grid');
const cards = Array.from(document.querySelectorAll('.product-card'));
const status = document.querySelector('#filter-status');
const sortSelect = document.querySelector('#sort');
const sortLabels = { default: '', asc: ', triés par prix croissant', desc: ', triés par prix décroissant' };

let currentFilter = 'all';
cards.forEach((card, index) => { card.dataset.order = index; }); // ordre d'origine

function render() {
  const mode = sortSelect ? sortSelect.value : 'default';
  const sorted = [...cards].sort((a, b) => {
    if (mode === 'asc') return a.dataset.price - b.dataset.price;
    if (mode === 'desc') return b.dataset.price - a.dataset.price;
    return a.dataset.order - b.dataset.order;
  });
  let visible = 0;
  sorted.forEach((card) => {
    grid.appendChild(card); // l'ordre du DOM = l'ordre visuel = l'ordre de tabulation
    const show = currentFilter === 'all' || card.dataset.category === currentFilter;
    card.hidden = !show;
    if (show) visible++;
  });
  if (status) {
    status.textContent = `${visible} article${visible > 1 ? 's' : ''} affiché${visible > 1 ? 's' : ''}${sortLabels[mode]}`;
  }
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  });
});

if (sortSelect) sortSelect.addEventListener('change', render);
