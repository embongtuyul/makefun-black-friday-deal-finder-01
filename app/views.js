// Views: turns deal data into HTML strings. One job per function — a card,
// a detail page, the top-five strip, and the small pieces they share.

import { CHECKED_LABEL, STORES, VERDICTS, dealScore, discountPct, savedAmount } from './data.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function verdictChip(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${v.blurb}">${v.label}</span>`;
}

export function storeBadge(deal) {
  const s = STORES[deal.store];
  return `<span class="store">${s.name}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `
<article class="card" data-id="${deal.id}">
  <div class="card-top">
    <span class="cat">${deal.category}</span>
    ${storeBadge(deal)}
  </div>
  <h3 class="card-name"><a href="#/deal/${deal.id}">${deal.name}</a></h3>
  <div class="price-row">
    <span class="sale">${money(deal.sale)}</span>
    <span class="usual"><s>${money(deal.usual)}</s></span>
    <span class="pct">−${pct}%</span>
  </div>
  <p class="save-line">You save ${money(saved)} · Deal score ${dealScore(deal)}/100</p>
  <div class="card-verdict">${verdictChip(deal)}</div>
  <p class="evidence">${deal.evidence}</p>
  <div class="card-foot">
    <a class="shop-btn" href="${STORES[deal.store].url}" target="_blank" rel="noopener">Shop at ${STORES[deal.store].name} →</a>
    <a class="detail-link" href="#/deal/${deal.id}">Why it’s a deal</a>
  </div>
  <p class="checked">${CHECKED_LABEL} · Source: <a href="${deal.sourceUrl}" target="_blank" rel="noopener">${deal.source}</a></p>
</article>`;
}

export function topFiveStrip(deals) {
  const top = [...deals].sort((a, b) => dealScore(b) - dealScore(a)).slice(0, 5);
  const rows = top
    .map(
      (d, i) => `
    <a class="top-row" href="#/deal/${d.id}">
      <span class="top-rank">${i + 1}</span>
      <span class="top-name">${d.name}</span>
      <span class="top-store">${STORES[d.store].name}</span>
      <span class="top-price">${money(d.sale)}</span>
      <span class="top-pct">−${discountPct(d)}%</span>
      ${verdictChip(d)}
    </a>`,
    )
    .join('');
  return `<section class="top-five" aria-label="Best deals">
    <h2>Best of the best — ranked by deal score</h2>
    <p class="top-note">Score blends the discount, the dollars saved and whether the price is the lowest of the season.</p>
    ${rows}
  </section>`;
}

export function dealDetail(deal, allDeals) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const v = VERDICTS[deal.verdict];
  const same = allDeals.filter((d) => d.name === deal.name && d.id !== deal.id);
  const compare =
    deal.alsoAt && deal.alsoAt.length
      ? `<section class="compare">
      <h3>Same product, other stores</h3>
      <table class="compare-table">
        <tr><th>Store</th><th>Price</th></tr>
        <tr><td>${STORES[deal.store].name}</td><td><strong>${money(deal.sale)}</strong></td></tr>
        ${deal.alsoAt.map((a) => `<tr><td>${STORES[a.store].name}</td><td>${money(a.sale)}</td></tr>`).join('')}
      </table>
      <p class="compare-note">The price is the same everywhere this year — pick the store whose shipping or pickup suits you.</p>
    </section>`
      : '';
  const siblings =
    same.length === 0
      ? ''
      : `<section class="siblings"><h3>Same product elsewhere on this site</h3>${same.map(dealCard).join('')}</section>`;
  return `
  <article class="detail">
    <p class="back"><a href="#/">← All deals</a></p>
    <div class="detail-head">
      <div>
        <p class="detail-cat">${deal.category} · ${STORES[deal.store].name}</p>
        <h2>${deal.name}</h2>
      </div>
      ${verdictChip(deal)}
    </div>
    <div class="detail-prices">
      <div><span class="lbl">Sale price</span><span class="big-sale">${money(deal.sale)}</span></div>
      <div><span class="lbl">Usual price</span><span class="big-usual"><s>${money(deal.usual)}</s></span></div>
      <div><span class="lbl">Discount</span><span class="big-pct">−${pct}%</span></div>
      <div><span class="lbl">You save</span><span class="big-save">${money(saved)}</span></div>
    </div>
    <section class="verdict-box verdict-box-${deal.verdict}">
      <h3>Is it really a deal? ${v.label}</h3>
      <p>${v.blurb}. ${deal.evidence}</p>
    </section>
    <p class="checked-big">${CHECKED_LABEL}. Price read from ${deal.source} — <a href="${deal.sourceUrl}" target="_blank" rel="noopener">see the source</a>.</p>
    <a class="shop-btn shop-btn-big" href="${STORES[deal.store].url}" target="_blank" rel="noopener">Shop at ${STORES[deal.store].name} →</a>
    ${compare}
    ${siblings}
  </article>`;
}

export function emptyState() {
  return `<div class="empty">
    <h3>No deals match that search</h3>
    <p>Try a different word, a wider category, or a lower discount.</p>
  </div>`;
}
