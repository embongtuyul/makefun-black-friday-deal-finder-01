// App boot and behaviour: search, filters, sorting, hash routing and the
// header stats. No network calls — everything comes from data.js.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES, dealScore, discountPct, savedAmount } from './data.js';
import { dealCard, dealDetail, emptyState, money, topFiveStrip } from './views.js';

const state = {
  query: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  sort: 'score',
};

const grid = document.getElementById('grid');
const countLine = document.getElementById('count-line');
const topSlot = document.getElementById('top-five');
const detailSlot = document.getElementById('detail');

function applyFilters(deals) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name + ' ' + d.category + ' ' + STORES[d.store].name).toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    return true;
  });
}

function applySort(deals) {
  const sorted = [...deals];
  if (state.sort === 'score') sorted.sort((a, b) => dealScore(b) - dealScore(a));
  if (state.sort === 'pct') sorted.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === 'saved') sorted.sort((a, b) => savedAmount(b) - savedAmount(a));
  if (state.sort === 'price-asc') sorted.sort((a, b) => a.sale - b.sale);
  if (state.sort === 'price-desc') sorted.sort((a, b) => b.sale - a.sale);
  return sorted;
}

function renderStats() {
  const totalSaved = DEALS.reduce((sum, d) => sum + savedAmount(d), 0);
  const trueLows = DEALS.filter((d) => d.verdict === 'true-low').length;
  document.getElementById('stat-deals').textContent = String(DEALS.length);
  document.getElementById('stat-saved').textContent = money(totalSaved);
  document.getElementById('stat-lows').textContent = String(trueLows);
  document.getElementById('stat-checked').textContent = CHECKED_LABEL;
}

function renderList() {
  const filtered = applySort(applyFilters(DEALS));
  grid.innerHTML = filtered.length ? filtered.map(dealCard).join('') : emptyState();
  countLine.textContent = `Showing ${filtered.length} of ${DEALS.length} deals`;
  topSlot.innerHTML = state.query || state.category !== 'All' || state.store !== 'All' || state.minDiscount > 0 ? '' : topFiveStrip(DEALS);
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    detailSlot.innerHTML = `<p class="back"><a href="#/">← All deals</a></p><div class="empty"><h3>Deal not found</h3><p>That link may be out of date.</p></div>`;
    return;
  }
  detailSlot.innerHTML = dealDetail(deal, DEALS);
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    document.getElementById('list-view').hidden = true;
    detailSlot.hidden = false;
    renderDetail(match[1]);
  } else {
    detailSlot.hidden = true;
    document.getElementById('list-view').hidden = false;
    renderList();
  }
}

function buildFilterOptions() {
  const catSel = document.getElementById('filter-category');
  const storeSel = document.getElementById('filter-store');
  for (const c of CATEGORIES) {
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    catSel.appendChild(o);
  }
  for (const [key, s] of Object.entries(STORES)) {
    const o = document.createElement('option');
    o.value = key;
    o.textContent = s.name;
    storeSel.appendChild(o);
  }
}

function bindControls() {
  document.getElementById('search').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderList();
  });
  document.getElementById('filter-category').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderList();
  });
  document.getElementById('filter-store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById('filter-discount').addEventListener('change', (e) => {
    state.minDiscount = Number(e.target.value);
    renderList();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
  document.getElementById('clear-filters').addEventListener('click', () => {
    state.query = '';
    state.category = 'All';
    state.store = 'All';
    state.minDiscount = 0;
    state.sort = 'score';
    document.getElementById('search').value = '';
    document.getElementById('filter-category').value = 'All';
    document.getElementById('filter-store').value = 'All';
    document.getElementById('filter-discount').value = '0';
    document.getElementById('sort').value = 'score';
    renderList();
  });
  window.addEventListener('hashchange', route);
}

buildFilterOptions();
bindControls();
renderStats();
route();
