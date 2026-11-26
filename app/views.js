// Views for the Meridia National Statistics Office site. Each view is a function returning an
// HTML string; interactive behaviour is wired after insertion by main.js (see bindExplore).
import * as D from './data.js';
import * as C from './charts.js';

const el = (id) => document.getElementById(id);
const pct = (v, d = 1) => `${v >= 0 ? '+' : ''}${v.toFixed(d)}%`;

function deltaSpan(diff, goodWhenDown = false, suffix = 'pts') {
  if (diff === 0) return `<span class="delta flat">no change</span>`;
  const up = diff > 0;
  const good = goodWhenDown ? !up : up;
  const arrow = up ? '▲' : '▼';
  return `<span class="delta ${good ? 'down' : 'up'}">${arrow} ${Math.abs(diff).toFixed(1)}${suffix} vs 2024</span>`;
}

function pageHead(eyebrow, title, lede) {
  return `<div class="page-head"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="lede">${lede}</p></div>`;
}

// ---------------- Overview ----------------
export function overview() {
  const L = D.latest;
  const popDelta = ((L.population - L.populationPrev) / L.populationPrev) * 100;
  const gdpDelta = ((L.gdpNominal - L.gdpNominalPrev) / L.gdpNominalPrev) * 100;
  const unDelta = L.unemployment - D.unemployment[D.unemployment.length - 2];
  const infDelta = L.inflation - D.inflation[D.inflation.length - 2];
  const lifeDelta = L.lifeExpectancy - D.lifeExpectancy[D.lifeExpectancy.length - 2];
  const incDelta = ((L.medianIncome - D.medianIncome[D.medianIncome.length - 2]) / D.medianIncome[D.medianIncome.length - 2]) * 100;

  const cards = [
    { t: 'Population', v: `${(L.population / 1000).toFixed(2)}M`, d: deltaSpan(popDelta, false, '%'), s: D.populationTotal.slice(-12), n: 'Residents, 1 July 2025 (thousands: ' + L.population.toLocaleString('en-US') + ')' },
    { t: 'GDP (nominal)', v: `Mk ${L.gdpNominal.toFixed(0)}bn`, d: deltaSpan(gdpDelta, false, '%'), s: D.gdpNominalBn.slice(-12), n: 'Current prices; per capita Mk ' + L.gdpPerCapita.toLocaleString('en-US') },
    { t: 'Unemployment', v: `${L.unemployment.toFixed(1)}%`, d: deltaSpan(unDelta, true), s: D.unemployment.slice(-12), n: 'Labour Force Survey, seasonally adjusted' },
    { t: 'Inflation (CPI)', v: `${L.inflation.toFixed(1)}%`, d: deltaSpan(infDelta, true, 'pts'), s: D.inflation.slice(-12), n: 'Annual average, 2015 = 100 base' },
    { t: 'Life expectancy', v: `${L.lifeExpectancy.toFixed(1)} yrs`, d: deltaSpan(lifeDelta, false, 'yrs'), s: D.lifeExpectancy.slice(-12), n: 'At birth, both sexes' },
    { t: 'Median income', v: `Mk ${L.medianIncome.toLocaleString('en-US')}`, d: deltaSpan(incDelta, false, '%'), s: D.medianIncome.slice(-12), n: 'Household median, per year, nominal' },
    { t: 'Births per 1,000', v: L.birthRate.toFixed(1), d: `<span class="delta flat">crude rate</span>`, s: D.birthRate.slice(-12), n: 'Deaths per 1,000: ' + L.deathRate.toFixed(1) },
    { t: 'Tertiary attainment', v: `${L.tertiary.toFixed(1)}%`, d: `<span class="delta flat">aged 25+</span>`, s: [21.8, 22.5, 23.1, 23.8, 24.6, 25.1, 25.6, 26.3], n: 'Bachelor degree or higher' },
  ];

  const cardHtml = cards
    .map(
      (c) => `
      <div class="card">
        <h3>${c.t}</h3>
        <div class="big">${c.v}</div>
        ${c.d}
        ${C.sparkline(c.s)}
        <div class="note">${c.n}</div>
      </div>`,
    )
    .join('');

  return (
    pageHead('Reference year 2025', 'Meridia at a glance', `Key indicators for the ${D.META.country}. Every figure below carries its source series and moves with the underlying data on the other pages.`) +
    `<div class="grid grid-4">${cardHtml}</div>` +
    `<h2 class="section-title">Two decades of population and output</h2>` +
    `<div class="grid grid-2">` +
    `<div class="card"><h3>Resident population (thousands)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Population', values: D.populationTotal }], showArea: true, yLabel: 'thousands' })}</div><div class="note">Source: MNSO Annual Population Estimates.</div></div>` +
    `<div class="card"><h3>Real GDP volume (2015 = 100)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Real GDP', values: D.gdpRealIndex }], showArea: true, yFmt: (v) => v.toFixed(0), yLabel: 'index' })}</div><div class="note">Source: MNSO National Accounts, chain-linked volume.</div></div>` +
    `</div>` +
    `<h2 class="section-title">Where to next</h2>` +
    `<div class="grid grid-3">` +
    `<a class="card" href="#/population"><h3>Population</h3><p class="note">Age pyramid, birth and death rates, life expectancy over 20 years.</p></a>` +
    `<a class="card" href="#/economy"><h3>Economy</h3><p class="note">GDP, inflation and unemployment, with median household income.</p></a>` +
    `<a class="card" href="#/explore"><h3>Explore the data</h3><p class="note">Filter, sort, search and export the full regional indicator table as CSV.</p></a>` +
    `</div>`
  );
}

// ---------------- Population ----------------
export function population() {
  const pyramidRows = D.pyramid;
  const maleTotal = pyramidRows.reduce((a, r) => a + r.male, 0);
  const femaleTotal = pyramidRows.reduce((a, r) => a + r.female, 0);

  return (
    pageHead('Demography', 'Population', 'How many people live in Meridia, how old they are, and how the age structure has shifted over twenty years of falling fertility and rising longevity.') +
    `<div class="grid grid-4">` +
    `<div class="card"><h3>Total population</h3><div class="big">${(D.latest.population / 1000).toFixed(2)}M</div><div class="note">${D.latest.population.toLocaleString('en-US')} residents, 1 July 2025</div></div>` +
    `<div class="card"><h3>Annual change</h3><div class="big">${D.populationChangePct().toFixed(2)}%</div><div class="note">Natural increase plus net migration</div></div>` +
    `<div class="card"><h3>Median age</h3><div class="big">40.6 yrs</div><div class="note">Up from 36.9 in 2006</div></div>` +
    `<div class="card"><h3>Dependency ratio</h3><div class="big">${D.dependencyRatio.total.toFixed(1)}</div><div class="note">Per 100 aged 15–64 (old-age ${D.dependencyRatio.old.toFixed(1)})</div></div>` +
    `</div>` +
    `<h2 class="section-title">Age and sex structure, 2025</h2>` +
    `<div class="grid grid-2">` +
    `<div class="card"><h3>Population pyramid (thousands)</h3><div class="chart-wrap">${C.pyramidChart(pyramidRows)}</div><div class="legend"><span><i class="swatch blue"></i> Male (${(maleTotal / 1000).toFixed(2)}M)</span><span><i class="swatch amber"></i> Female (${(femaleTotal / 1000).toFixed(2)}M)</span></div><div class="note">Source: MNSO Annual Population Estimates, single-year tabulation.</div></div>` +
    `<div class="card"><h3>Share by broad age group</h3><div class="chart-wrap">${C.barChart({ labels: D.byAge.map((a) => a.group), values: D.byAge.map((a) => a.share), valueFmt: (v) => v.toFixed(1) + '%', yLabel: '% of total' })}</div><div class="note">Working-age residents (15–64) are ${(100 - D.byAge[0].share - D.byAge[4].share - D.byAge[5].share).toFixed(1)}% of the population.</div></div>` +
    `</div>` +
    `<h2 class="section-title">Vital rates and longevity, 2006–2025</h2>` +
    `<div class="grid grid-2">` +
    `<div class="card"><h3>Births and deaths per 1,000 residents</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Births', values: D.birthRate, cls: '' }, { name: 'Deaths', values: D.deathRate, cls: 'amber' }], valueFmt: (v) => v.toFixed(1), yLabel: 'per 1,000' })}</div><div class="legend"><span><i class="swatch blue"></i> Crude birth rate</span><span><i class="swatch amber"></i> Crude death rate</span></div><div class="note">Births have fallen every year since 2006; deaths rise as the population ages.</div></div>` +
    `<div class="card"><h3>Life expectancy at birth (years)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Life expectancy', values: D.lifeExpectancy }], showArea: true, valueFmt: (v) => v.toFixed(1), yFmt: (v) => v.toFixed(0), yLabel: 'years' })}</div><div class="note">A ${ (D.lifeExpectancy[D.lifeExpectancy.length - 1] - D.lifeExpectancy[0]).toFixed(1) }-year gain since 2006, with a dip in 2020.</div></div>` +
    `</div>`
  );
}

// ---------------- Economy ----------------
export function economy() {
  const realGrowth = D.gdpRealIndex;
  const growthRates = realGrowth.map((v, i) => (i === 0 ? 0 : ((v - realGrowth[i - 1]) / realGrowth[i - 1]) * 100));

  return (
    pageHead('National accounts & labour market', 'Economy', 'Output, prices and jobs. Nominal GDP is at current prices in Meridian marks; the volume index removes inflation, and growth is derived from it.') +
    `<div class="kpi-strip">` +
    `<div class="kpi"><span class="k">Nominal GDP</span><span class="v">Mk ${D.latest.gdpNominal.toFixed(0)}bn</span><span class="d">${deltaSpan(((D.latest.gdpNominal - D.latest.gdpNominalPrev) / D.latest.gdpNominalPrev) * 100, false, '%')}</span></div>` +
    `<div class="kpi"><span class="k">Real growth</span><span class="v">${growthRates[growthRates.length - 1].toFixed(1)}%</span><span class="d note">volume, 2025</span></div>` +
    `<div class="kpi"><span class="k">GDP per capita</span><span class="v">Mk ${D.latest.gdpPerCapita.toLocaleString('en-US')}</span><span class="d note">nominal</span></div>` +
    `<div class="kpi"><span class="k">CPI inflation</span><span class="v">${D.latest.inflation.toFixed(1)}%</span><span class="d">${deltaSpan(D.latest.inflation - D.inflation[D.inflation.length - 2], true, 'pts')}</span></div>` +
    `<div class="kpi"><span class="k">Unemployment</span><span class="v">${D.latest.unemployment.toFixed(1)}%</span><span class="d note">lowest in series</span></div>` +
    `<div class="kpi"><span class="k">Median income</span><span class="v">Mk ${D.latest.medianIncome.toLocaleString('en-US')}</span><span class="d note">per year</span></div>` +
    `</div>` +
    `<h2 class="section-title">Prices and the labour market</h2>` +
    `<div class="grid grid-3">` +
    `<div class="card"><h3>CPI inflation (%)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Inflation', values: D.inflation }], showArea: true, valueFmt: (v) => v.toFixed(1), yLabel: '% change' })}</div><div class="note">The 2022 spike (6.8%) reflects the energy price shock; it has since unwound.</div></div>` +
    `<div class="card"><h3>Unemployment rate (%)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Unemployment', values: D.unemployment }], showArea: true, valueFmt: (v) => v.toFixed(1), yLabel: '% of labour force' })}</div><div class="note">At ${D.latest.unemployment.toFixed(1)}%, the lowest in the series.</div></div>` +
    `<div class="card"><h3>Nominal GDP (Mk bn)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Nominal GDP', values: D.gdpNominalBn }], showArea: true, yLabel: 'Mk bn' })}</div><div class="note">Source: MNSO National Accounts.</div></div>` +
    `</div>` +
    `<h2 class="section-title">Output and incomes</h2>` +
    `<div class="grid grid-3">` +
    `<div class="card"><h3>Annual real growth (%)</h3><div class="chart-wrap">${C.barChart({ labels: D.populationYears.map(String), values: growthRates, valueFmt: (v) => v.toFixed(1) + '%', colorFn: (v) => (v < 0 ? 'bar amber' : 'bar'), yLabel: '% change' })}</div><div class="note">Negative bars (amber) mark the 2009 and 2020 downturns.</div></div>` +
    `<div class="card"><h3>Median income (Mk/year)</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Median income', values: D.medianIncome }], showArea: true, yLabel: 'Mk/year' })}</div><div class="note">Nominal; up ${pct(((D.latest.medianIncome - D.medianIncome[0]) / D.medianIncome[0]) * 100, 0)} since 2006.</div></div>` +
    `<div class="card"><h3>Income vs prices</h3><div class="chart-wrap">${C.lineChart({ labels: D.populationYears.map(String), series: [{ name: 'Median income (indexed)', values: D.medianIncome.map((v) => (v / D.medianIncome[9]) * 100) }, { name: 'Price level (CPI, indexed)', values: (() => { let p = 100; return D.inflation.map((r, i) => (i === 0 ? 100 : (p = p * (1 + r / 100)))); })() }], valueFmt: (v) => v.toFixed(0), yFmt: (v) => v.toFixed(0), yLabel: '2015 = 100' })}</div><div class="legend"><span><i class="swatch blue"></i> Median income</span><span><i class="swatch amber"></i> Price level</span></div><div class="note">Real purchasing power has risen steadily apart from 2022.</div></div>` +
    `</div>`
  );
}

// ---------------- Regions ----------------
export function regions() {
  const byPop = [...D.regions].sort((a, b) => b.population - a.population);
  const byIncome = [...D.regions].sort((a, b) => b.medianIncome - a.medianIncome);
  const byUnemp = [...D.regions].sort((a, b) => a.unemployment - b.unemployment);

  return (
    pageHead('Subnational statistics', 'Regions', 'Six statistical regions. The capital region is the economic centre of gravity; the Frontier Territories trail on every indicator.') +
    `<div class="grid grid-2">` +
    `<div class="card"><h3>Population by region (thousands)</h3><div class="chart-wrap">${C.regionMap(D.regions, { valueFn: (r) => r.population, valueFmt: (v) => v.toLocaleString('en-US') + 'k' })}</div><div class="note">Darker = more residents. Hover or long-press a region for its exact value.</div></div>` +
    `<div class="card"><h3>Share of national GDP (%)</h3><ul class="rank-list">${C.rankedBars([...D.regions].sort((a, b) => b.gdpShare - a.gdpShare).map((r) => ({ name: r.name, value: r.gdpShare })), { valueFmt: (v) => v.toFixed(1) + '%' })}</ul><div class="note">Central Capital alone produces ${D.regions[0].gdpShare.toFixed(1)}% of output.</div></div>` +
    `</div>` +
    `<h2 class="section-title">Ranked indicators</h2>` +
    `<div class="grid grid-3">` +
    `<div class="card"><h3>Population</h3><ul class="rank-list">${C.rankedBars(byPop.map((r) => ({ name: r.name, value: r.population })), { valueFmt: (v) => v.toLocaleString('en-US') + 'k' })}</ul></div>` +
    `<div class="card"><h3>Median income (Mk/yr)</h3><ul class="rank-list">${C.rankedBars(byIncome.map((r) => ({ name: r.name, value: r.medianIncome })), { valueFmt: (v) => v.toLocaleString('en-US'), colorClass: 'bar amber' })}</ul></div>` +
    `<div class="card"><h3>Unemployment (lowest first)</h3><ul class="rank-list">${C.rankedBars(byUnemp.map((r) => ({ name: r.name, value: r.unemployment })), { valueFmt: (v) => v.toFixed(1) + '%' })}</ul></div>` +
    `</div>` +
    `<h2 class="section-title">Regional detail</h2>` +
    `<div class="table-scroll"><table class="data"><thead><tr><th>Region</th><th>Population (k)</th><th>GDP share</th><th>Unemployment</th><th>Median income</th><th>Life expectancy</th></tr></thead><tbody>${D.regions
      .map(
        (r) =>
          `<tr><td>${r.name}</td><td>${r.population.toLocaleString('en-US')}</td><td>${r.gdpShare.toFixed(1)}%</td><td>${r.unemployment.toFixed(1)}%</td><td>Mk ${r.medianIncome.toLocaleString('en-US')}</td><td>${r.lifeExp.toFixed(1)} yrs</td></tr>`,
      )
      .join('')}</tbody></table></div>`
  );
}

// ---------------- Explore (filterable, sortable, searchable, CSV) ----------------
export function explore() {
  return (
    pageHead('Data explorer', 'Explore the data', 'The full regional indicator table behind this site. Search, filter by region or indicator, sort any column, and export the current view as CSV — all in your browser.') +
    `<div class="controls">
      <div class="field" style="flex:1 1 220px"><label for="q">Search</label><input type="search" id="q" placeholder="Search region, indicator, source…"></div>
      <div class="field"><label for="regionSel">Region</label><select id="regionSel"><option value="">All regions</option>${D.regions.map((r) => `<option value="${r.name}">${r.name}</option>`).join('')}</select></div>
      <div class="field"><label for="indSel">Indicator</label><select id="indSel"><option value="">All indicators</option>${D.indicators.map((i) => `<option value="${i}">${i}</option>`).join('')}</select></div>
      <div class="field"><label>&nbsp;</label><button class="btn ghost" id="resetBtn">Reset</button></div>
      <div class="field"><label>&nbsp;</label><button class="btn" id="csvBtn">Export CSV</button></div>
    </div>
    <div id="exploreTable"></div>`
  );
}

const state = { q: '', region: '', indicator: '', sortKey: 'region', sortDir: 1 };

function filtered() {
  const q = state.q.trim().toLowerCase();
  return D.tableRows.filter((r) => {
    if (state.region && r.region !== state.region) return false;
    if (state.indicator && r.indicator !== state.indicator) return false;
    if (!q) return true;
    return [r.region, r.indicator, r.unit, r.source, String(r.value)].some((f) => f.toLowerCase().includes(q));
  });
}

function sorted(rows) {
  const k = state.sortKey;
  const dir = state.sortDir;
  return [...rows].sort((a, b) => {
    const av = a[k];
    const bv = b[k];
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });
}

export function renderExploreTable() {
  const rows = sorted(filtered());
  const cols = [
    { key: 'region', label: 'Region' },
    { key: 'indicator', label: 'Indicator' },
    { key: 'value', label: 'Value' },
    { key: 'unit', label: 'Unit' },
    { key: 'year', label: 'Year' },
    { key: 'source', label: 'Source' },
  ];
  const head = cols
    .map((c) => `<th data-key="${c.key}">${c.label}<span class="arrow">${state.sortKey === c.key ? (state.sortDir === 1 ? '▲' : '▼') : ''}</span></th>`)
    .join('');
  const body = rows.length
    ? rows
        .map(
          (r) =>
            `<tr><td>${r.region}</td><td>${r.indicator}</td><td>${Number.isInteger(r.value) ? r.value.toLocaleString('en-US') : r.value.toFixed(1)}</td><td>${r.unit}</td><td>${r.year}</td><td>${r.source}</td></tr>`,
        )
        .join('')
    : `<tr><td colspan="6" style="text-align:center;color:#4a5872;padding:1.2rem">No rows match the current filters.</td></tr>`;

  el('exploreTable').innerHTML =
    `<div class="count">${rows.length} of ${D.tableRows.length} rows</div>` +
    `<div class="table-scroll"><table class="data"><thead><tr>${head}</tr></thead><tbody>${body}</tbody><caption>Republic of Meridia, reference year ${D.META.referenceYear}. Sources: MNSO series named per row.</caption></table></div>`;

  el('exploreTable').querySelectorAll('th[data-key]').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.key;
      if (state.sortKey === k) state.sortDir = -state.sortDir;
      else {
        state.sortKey = k;
        state.sortDir = k === 'value' || k === 'year' ? -1 : 1;
      }
      renderExploreTable();
    });
  });
  return rows;
}

export function bindExplore() {
  renderExploreTable();
  const q = el('q');
  const rs = el('regionSel');
  const is = el('indSel');
  q.addEventListener('input', () => { state.q = q.value; renderExploreTable(); });
  rs.addEventListener('change', () => { state.region = rs.value; renderExploreTable(); });
  is.addEventListener('change', () => { state.indicator = is.value; renderExploreTable(); });
  el('resetBtn').addEventListener('click', () => {
    state.q = ''; state.region = ''; state.indicator = ''; state.sortKey = 'region'; state.sortDir = 1;
    q.value = ''; rs.value = ''; is.value = '';
    renderExploreTable();
  });
  el('csvBtn').addEventListener('click', () => {
    const rows = sorted(filtered());
    const cols = ['region', 'indicator', 'value', 'unit', 'year', 'source'];
    const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n');
    // Build the file locally: a Blob URL, no network involved.
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meridia-regional-indicators-2025.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

export const VIEWS = {
  '/': { render: overview, title: 'Overview' },
  '/population': { render: population, title: 'Population' },
  '/economy': { render: economy, title: 'Economy' },
  '/regions': { render: regions, title: 'Regions' },
  '/explore': { render: explore, bind: bindExplore, title: 'Explore' },
};
