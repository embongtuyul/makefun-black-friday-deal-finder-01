# Black Friday, Checked

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/embongtuyul/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/embongtuyul/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A deal finder for Black Friday 2026, built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**34 real deals, each price-checked by the agent on 28 Nov 2026** — the morning after Black Friday — from Amazon, Best Buy, Walmart and Target. Every card shows the product, the store, the sale price, the usual price, the discount, when the price was checked, the source where it was read, and an honest verdict:

- **TRUE LOW** — the lowest price of the season the sources could show
- **STRONG DEAL** — a deep, genuine cut
- **ROUTINE SALE** — a small or familiar cut, said plainly instead of hyped

Search and filters work (by text, category, store and minimum discount), with sorting by deal score, biggest % off, biggest dollars saved, or price. Each deal has its own page with the verdict evidence and, where the same product sells at several stores, a side-by-side price comparison.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static server. The site is static files only — no build step, no network requests.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
