document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.blog-grid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll('.blog-card')];
  const filters = [...document.querySelectorAll('.blog-filter')];
  const search = document.querySelector('#blog-search-input');
  const clear = document.querySelector('#blog-search-clear');
  const count = document.querySelector('.blog-result-count');
  const empty = document.querySelector('.blog-empty');
  const english = document.documentElement.lang === 'en';
  let activeFilter = 'all';

  const normalize = value => value.toLocaleLowerCase(english ? 'en' : 'tr')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').trim();

  const apply = () => {
    const query = normalize(search?.value || '');
    let visible = 0;
    for (const card of cards) {
      const categories = (card.dataset.categories || '').split(/\s+/);
      const text = normalize(card.dataset.search || '');
      const show = (activeFilter === 'all' || categories.includes(activeFilter)) && (!query || text.includes(query));
      card.hidden = !show;
      if (show) visible++;
    }
    if (count) count.textContent = english ? `${visible} articles` : `${visible} yazı`;
    if (empty) empty.hidden = visible !== 0;
  };

  const selectFilter = key => {
    activeFilter = key;
    for (const button of filters) {
      const selected = button.dataset.filter === key;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    apply();
  };

  const readHash = () => {
    const key = new URLSearchParams(location.hash.replace(/^#/, '')).get('category');
    selectFilter(filters.some(button => button.dataset.filter === key) ? key : 'all');
  };

  document.querySelector('.blog-filters')?.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (button) selectFilter(button.dataset.filter);
  });
  empty?.addEventListener('click', event => {
    if (event.target.closest('[data-filter="all"]')) {
      if (search) search.value = '';
      selectFilter('all');
    }
  });
  search?.addEventListener('input', apply);
  clear?.addEventListener('click', () => {
    if (search) {
      search.value = '';
      search.focus();
      apply();
    }
  });
  window.addEventListener('hashchange', readHash);
  readHash();
});
