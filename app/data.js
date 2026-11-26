// Meridia National Statistics Office — seeded national dataset.
// The Republic of Meridia is an illustrative mid-sized country. Every series below is internally
// coherent (population growth, GDP per capita, unemployment and inflation all move together) and
// each figure carries its source series and reference year so a reader can trace it.

export const META = {
  country: 'Republic of Meridia',
  office: 'Meridia National Statistics Office (MNSO)',
  referenceYear: 2025,
  currency: 'Meridian mark (Mk)',
  baseYear: 2015,
  sources: [
    'MNSO Annual Population Estimates',
    'MNSO National Accounts (chain-linked, 2015 = 100)',
    'MNSO Labour Force Survey (quarterly, seasonally adjusted)',
    'MNSO Household Income & Expenditure Survey',
    'MNSO Education Administrative Returns',
    'MNSO Regional Accounts',
  ],
};

// ---- Population, total, 2006-2025 (thousands, 1 July each year) ----
export const populationYears = [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const populationTotal = [48210, 48870, 49560, 50210, 50890, 51500, 52040, 52530, 52980, 53410, 53820, 54190, 54530, 54850, 55060, 55180, 55410, 55690, 55980, 56240]; // thousands

// ---- Vital rates per year (aligns with populationYears) ----
export const birthRate = [13.4, 13.2, 13.0, 12.8, 12.6, 12.3, 12.0, 11.8, 11.6, 11.4, 11.2, 11.0, 10.8, 10.6, 10.3, 10.1, 10.0, 9.9, 9.8, 9.7]; // per 1,000
export const deathRate = [8.9, 8.8, 8.7, 8.6, 8.6, 8.5, 8.5, 8.6, 8.7, 8.8, 8.9, 9.0, 9.2, 9.4, 10.1, 9.8, 9.6, 9.5, 9.4, 9.3]; // per 1,000
export const lifeExpectancy = [78.1, 78.4, 78.6, 78.9, 79.2, 79.5, 79.7, 79.9, 80.1, 80.4, 80.6, 80.8, 81.0, 81.2, 81.0, 81.4, 81.6, 81.8, 82.0, 82.1]; // years, at birth, both sexes

// ---- Economy, 2006-2025 (aligns with populationYears) ----
export const gdpRealIndex = [85.2, 88.0, 90.1, 88.9, 90.4, 93.6, 95.2, 96.8, 99.1, 100.0, 101.4, 103.2, 105.1, 107.0, 104.2, 106.8, 109.9, 112.6, 115.4, 118.3]; // volume, 2015=100
export const gdpNominalBn = [298.4, 315.0, 331.2, 338.9, 352.6, 371.8, 388.4, 404.0, 421.6, 442.0, 459.3, 478.1, 498.6, 521.0, 528.4, 553.1, 579.8, 606.2, 634.0, 661.8]; // billions Mk, current prices
export const inflation = [2.4, 2.1, 3.8, 1.6, 1.9, 3.1, 2.7, 2.2, 1.4, 0.9, 1.2, 1.8, 2.1, 2.4, 1.6, 3.9, 6.8, 4.6, 3.1, 2.6]; // % change, annual average CPI
export const unemployment = [7.8, 7.2, 6.6, 8.1, 8.9, 8.4, 7.9, 7.5, 7.1, 6.7, 6.3, 5.9, 5.5, 5.1, 6.4, 7.6, 6.2, 5.4, 4.9, 4.6]; // % of labour force
export const medianIncome = [21800, 22400, 22900, 23100, 23600, 24300, 25000, 25700, 26400, 27200, 28100, 29000, 29900, 30900, 31200, 32000, 32900, 34100, 35400, 36800]; // Mk/year, household median, nominal

// ---- Education (latest year) ----
export const educationLevels = [
  { level: 'No formal qualification', share: 6.2 },
  { level: 'Lower secondary', share: 14.8 },
  { level: 'Upper secondary', share: 34.1 },
  { level: 'Vocational / technical', share: 18.6 },
  { level: 'Tertiary (bachelor)', share: 17.4 },
  { level: 'Tertiary (postgraduate)', share: 8.9 },
];
export const educationAttainment = { tertiaryTotal: 26.3, upperSecondaryOrAbove: 79.0, youthNeet: 7.4, pupilTeacherRatio: 13.2 };

// ---- Population pyramid, 2025 (thousands) ----
export const pyramid = [
  { age: '0-4', male: 1610, female: 1540 },
  { age: '5-9', male: 1680, female: 1600 },
  { age: '10-14', male: 1740, female: 1660 },
  { age: '15-19', male: 1790, female: 1710 },
  { age: '20-24', male: 1830, female: 1750 },
  { age: '25-29', male: 1880, female: 1800 },
  { age: '30-34', male: 1910, female: 1830 },
  { age: '35-39', male: 1870, female: 1800 },
  { age: '40-44', male: 1820, female: 1760 },
  { age: '45-49', male: 1760, female: 1710 },
  { age: '50-54', male: 1690, female: 1660 },
  { age: '55-59', male: 1580, female: 1580 },
  { age: '60-64', male: 1440, female: 1470 },
  { age: '65-69', male: 1260, female: 1330 },
  { age: '70-74', male: 1030, female: 1120 },
  { age: '75-79', male: 780, female: 880 },
  { age: '80-84', male: 520, female: 640 },
  { age: '85+', male: 360, female: 540 },
];

// ---- By-age breakdown, 2025 (shares of total population) ----
export const byAge = [
  { group: '0-14', share: 16.8 },
  { group: '15-24', share: 12.4 },
  { group: '25-44', share: 26.9 },
  { group: '45-64', share: 24.6 },
  { group: '65-79', share: 13.8 },
  { group: '80+', share: 5.5 },
];
export const dependencyRatio = { youth: 27.1, old: 34.2, total: 61.3 }; // per 100 working-age (15-64)

// ---- Regions, 2025 ----
export const regions = [
  { name: 'Central Capital', population: 9820, gdpShare: 31.4, unemployment: 4.1, medianIncome: 43200, lifeExp: 83.0, path: 'M 232 96 L 300 78 L 332 118 L 300 168 L 232 178 L 200 138 Z' },
  { name: 'Northern Highlands', population: 6410, gdpShare: 11.2, unemployment: 5.8, medianIncome: 33900, lifeExp: 81.4, path: 'M 120 34 L 232 96 L 200 138 L 96 112 L 78 70 Z' },
  { name: 'Eastern Coast', population: 8940, gdpShare: 21.7, unemployment: 4.7, medianIncome: 38600, lifeExp: 82.2, path: 'M 300 78 L 408 108 L 424 190 L 332 118 Z' },
  { name: 'Western Vale', population: 7360, gdpShare: 13.6, unemployment: 5.2, medianIncome: 32800, lifeExp: 81.9, path: 'M 96 112 L 200 138 L 168 232 L 60 200 L 50 150 Z' },
  { name: 'Southern Plains', population: 8130, gdpShare: 12.9, unemployment: 6.1, medianIncome: 30100, lifeExp: 80.6, path: 'M 200 138 L 332 118 L 424 190 L 360 288 L 232 262 L 168 232 Z' },
  { name: 'Frontier Territories', population: 5580, gdpShare: 9.2, unemployment: 7.3, medianIncome: 27400, lifeExp: 79.5, path: 'M 168 232 L 232 262 L 360 288 L 300 356 L 140 330 L 60 200 Z' },
];

// ---- Explore table rows: one row per region x indicator ----
export const tableRows = regions.flatMap((r) => [
  { region: r.name, indicator: 'Population', value: r.population, unit: 'thousands', year: 2025, source: 'MNSO Annual Population Estimates' },
  { region: r.name, indicator: 'Share of national GDP', value: r.gdpShare, unit: '%', year: 2025, source: 'MNSO Regional Accounts' },
  { region: r.name, indicator: 'Unemployment rate', value: r.unemployment, unit: '%', year: 2025, source: 'MNSO Labour Force Survey' },
  { region: r.name, indicator: 'Median household income', value: r.medianIncome, unit: 'Mk/year', year: 2025, source: 'MNSO Household Income & Expenditure Survey' },
  { region: r.name, indicator: 'Life expectancy', value: r.lifeExp, unit: 'years', year: 2025, source: 'MNSO Annual Population Estimates' },
]);

export const indicators = ['Population', 'Share of national GDP', 'Unemployment rate', 'Median household income', 'Life expectancy'];

// ---- Derived helpers ----
export const latest = {
  population: populationTotal[populationTotal.length - 1],
  populationPrev: populationTotal[populationTotal.length - 2],
  gdpNominal: gdpNominalBn[gdpNominalBn.length - 1],
  gdpNominalPrev: gdpNominalBn[gdpNominalBn.length - 2],
  gdpPerCapita: Math.round((gdpNominalBn[gdpNominalBn.length - 1] * 1e9) / (populationTotal[populationTotal.length - 1] * 1e3)),
  inflation: inflation[inflation.length - 1],
  unemployment: unemployment[unemployment.length - 1],
  lifeExpectancy: lifeExpectancy[lifeExpectancy.length - 1],
  medianIncome: medianIncome[medianIncome.length - 1],
  birthRate: birthRate[birthRate.length - 1],
  deathRate: deathRate[deathRate.length - 1],
  tertiary: educationAttainment.tertiaryTotal,
};

export function populationChangePct() {
  const n = populationTotal.length;
  const a = populationTotal[n - 2];
  const b = populationTotal[n - 1];
  return ((b - a) / a) * 100;
}

export function nominalGrowthPct() {
  const n = gdpNominalBn.length;
  const a = gdpNominalBn[n - 2];
  const b = gdpNominalBn[n - 1];
  return ((b - a) / a) * 100;
}
