# Meridia National Statistics Office

A static national statistics site for the Republic of Meridia — an illustrative mid-sized country
with a coherent, internally consistent twenty-year dataset. Built for
[make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

[![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Chyxd24/national-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Chyxd24/national-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## What's inside

Plain static files under `app/` — no build step, no network request. Every chart is hand-rolled SVG.

| Route | View | What it shows |
|---|---|---|
| `#/` | Overview | 8 key indicators as big-number cards with sparklines, plus 20-year population & GDP |
| `#/population` | Population | Age/sex pyramid, broad-age breakdown, birth/death rates, life expectancy |
| `#/economy` | Economy | GDP, real growth, inflation, unemployment, median income, income vs prices |
| `#/regions` | Regions | Stylised region map, ranked bars for population/GDP/income/unemployment, detail table |
| `#/explore` | Explore | Filterable, sortable, searchable data table with client-side CSV export |

## Files

- `app/index.html` — SPA shell
- `app/style.css` — original design (off-white paper, deep blue, amber accent), mobile-first
- `app/data.js` — the seeded national dataset (population, GDP, inflation, unemployment, education, regions)
- `app/charts.js` — SVG chart renderers (sparkline, line, bar, pyramid, ranked bars, region map)
- `app/views.js` — the five views and the explore table logic
- `app/main.js` — hash router and boot
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to `/output`, writes `dossier.json`
- `serve.ts` — tiny local static server (`node serve.ts`)
- `screenshots/` — real browser renders of the site

## Run it

```bash
node serve.ts            # serves app/ on http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

## Data

Figures are modelled national-accounts and survey estimates for a fictional-but-coherent country, so
population growth, GDP per capita, inflation and unemployment all move together. Each value in the
explorer names its source series and reference year. Nothing is fetched over a network.
