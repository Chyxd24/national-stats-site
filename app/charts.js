// SVG chart renderers for the Meridia statistics site. No libraries: every chart is plain SVG
// built from strings, so the first load stays small and nothing is fetched from anywhere.

const SVG_NS = 'http://www.w3.org/2000/svg';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function openSvg(w, h, cls = 'chart') {
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" xmlns="${SVG_NS}" preserveAspectRatio="xMidYMid meet">`;
}

// Friendly number formatting used across charts.
export function fmtNum(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  const abs = Math.abs(v);
  if (abs >= 1e9) return (v / 1e9).toFixed(1) + 'B';
  if (abs >= 1e6) return (v / 1e6).toFixed(abs >= 1e7 ? 0 : 1) + 'M';
  if (abs >= 1e4) return (v / 1e3).toFixed(0) + 'k';
  if (abs >= 100) return v.toFixed(0);
  if (abs >= 10) return v.toFixed(1);
  return v.toFixed(2);
}

// ---- Sparkline: small line with area, for indicator cards ----
export function sparkline(values, { w = 120, h = 34, cls = '' } = {}) {
  if (!values || values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 3;
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map((p) => p.join(',')).join(' ');
  const area = `M${pts[0][0]},${h - pad} ` + pts.map((p) => `L${p[0]},${p[1]}`).join(' ') + ` L${pts[pts.length - 1][0]},${h - pad} Z`;
  const last = pts[pts.length - 1];
  return (
    openSvg(w, h, 'chart ' + cls) +
    `<path class="area-fill" d="${area}"/>` +
    `<polyline class="line-series" points="${line}"/>` +
    `<circle class="dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.4"/>` +
    `</svg>`
  );
}

// ---- Line / multi-line time series with axes ----
export function lineChart({ series, labels, height = 210, yFmt = fmtNum, yLabel = '', showArea = false }) {
  const w = 560;
  const h = height;
  const m = { t: 16, r: 14, b: 34, l: 52 };
  const iw = w - m.l - m.r;
  const ih = h - m.t - m.b;
  const all = series.flatMap((s) => s.values);
  const rawMin = Math.min(...all);
  const rawMax = Math.max(...all);
  const pad = (rawMax - rawMin) * 0.08 || Math.abs(rawMax) * 0.05 || 1;
  const min = rawMin - pad;
  const max = rawMax + pad;
  const n = labels.length;
  const x = (i) => m.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v) => m.t + ih - ((v - min) / (max - min || 1)) * ih;

  // gridlines (4)
  let g = '';
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    const yy = y(v);
    g += `<line class="grid-line" x1="${m.l}" y1="${yy.toFixed(1)}" x2="${m.l + iw}" y2="${yy.toFixed(1)}"/>`;
    g += `<text class="tick-label" x="${m.l - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end">${esc(yFmt(v))}</text>`;
  }
  // x labels — thin out if crowded
  const step = Math.ceil(n / 10);
  for (let i = 0; i < n; i += step) {
    g += `<text class="tick-label" x="${x(i).toFixed(1)}" y="${m.t + ih + 16}" text-anchor="middle">${esc(labels[i])}</text>`;
  }
  g += `<line class="axis-line" x1="${m.l}" y1="${m.t + ih}" x2="${m.l + iw}" y2="${m.t + ih}"/>`;
  if (yLabel) g += `<text class="tick-label" x="${m.l}" y="${m.t - 4}">${esc(yLabel)}</text>`;

  series.forEach((s) => {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    if (showArea && series.length === 1) {
      const area = `M${x(0)},${m.t + ih} ` + s.values.map((v, i) => `L${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ') + ` L${x(n - 1)},${m.t + ih} Z`;
      g += `<path class="area-fill" d="${area}"/>`;
    }
    g += `<polyline class="line-series ${s.cls || ''}" points="${pts}"/>`;
  });
  return openSvg(w, h) + g + '</svg>';
}

// ---- Grouped / simple vertical bar chart ----
export function barChart({ labels, values, height = 210, yFmt = fmtNum, valueFmt = fmtNum, colorFn = null, yLabel = '' }) {
  const w = 560;
  const h = height;
  const m = { t: 16, r: 14, b: 48, l: 52 };
  const iw = w - m.l - m.r;
  const ih = h - m.t - m.b;
  const max = Math.max(...values, 0) * 1.08 || 1;
  const min = Math.min(...values, 0);
  const bw = iw / values.length;
  const barW = Math.min(bw * 0.68, 46);
  const y = (v) => m.t + ih - ((v - min) / (max - min || 1)) * ih;

  let g = '';
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    const yy = y(v);
    g += `<line class="grid-line" x1="${m.l}" y1="${yy.toFixed(1)}" x2="${m.l + iw}" y2="${yy.toFixed(1)}"/>`;
    g += `<text class="tick-label" x="${m.l - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end">${esc(yFmt(v))}</text>`;
  }
  g += `<line class="axis-line" x1="${m.l}" y1="${m.t + ih}" x2="${m.l + iw}" y2="${m.t + ih}"/>`;
  if (yLabel) g += `<text class="tick-label" x="${m.l}" y="${m.t - 4}">${esc(yLabel)}</text>`;

  values.forEach((v, i) => {
    const cx = m.l + i * bw + bw / 2;
    const yv = y(v);
    const y0 = y(Math.max(min, 0));
    const top = Math.min(yv, y0);
    const hgt = Math.max(1.5, Math.abs(y0 - yv));
    const fill = colorFn ? colorFn(v, i) : 'bar';
    g += `<rect class="${fill} bar-hover" x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${hgt.toFixed(1)}"><title>${esc(labels[i])}: ${esc(valueFmt(v))}</title></rect>`;
    g += `<text class="tick-label" x="${cx.toFixed(1)}" y="${m.t + ih + 15}" text-anchor="middle">${esc(labels[i])}</text>`;
  });
  return openSvg(w, h) + g + '</svg>';
}

// ---- Population pyramid (horizontal diverging bars) ----
export function pyramidChart(rows) {
  const w = 560;
  const rowH = 20;
  const m = { t: 20, r: 14, b: 42, l: 14 };
  const h = m.t + m.b + rows.length * rowH;
  const centre = w / 2;
  const gutter = 40; // reserved column down the middle for the age labels
  const halfW = centre - gutter / 2 - Math.max(m.l, m.r) - 8;
  const maxSide = Math.max(...rows.map((r) => Math.max(r.male, r.female)));
  const scale = halfW / maxSide;

  let g = '';
  g += `<text class="series-label" x="${m.l}" y="${m.t - 8}" text-anchor="start">Male</text>`;
  g += `<text class="series-label" x="${w - m.r}" y="${m.t - 8}" text-anchor="end">Female</text>`;
  rows.forEach((r, i) => {
    const yy = m.t + i * rowH;
    const mw = r.male * scale;
    const fw = r.female * scale;
    g += `<rect class="pyr-male bar-hover" x="${(centre - gutter / 2 - mw).toFixed(1)}" y="${yy}" width="${mw.toFixed(1)}" height="${rowH - 6}"><title>Male ${r.age}: ${r.male}k</title></rect>`;
    g += `<rect class="pyr-female bar-hover" x="${(centre + gutter / 2).toFixed(1)}" y="${yy}" width="${fw.toFixed(1)}" height="${rowH - 6}"><title>Female ${r.age}: ${r.female}k</title></rect>`;
    g += `<text class="tick-label" x="${centre}" y="${yy + rowH / 2 - 1}" text-anchor="middle">${esc(r.age)}</text>`;
  });
  g += `<line class="axis-line" x1="${centre}" y1="${m.t}" x2="${centre}" y2="${m.t + rows.length * rowH}"/>`;
  // scale ticks so bar length can be read (values are thousands)
  const baseY = m.t + rows.length * rowH;
  const tickVal = Math.pow(10, Math.floor(Math.log10(maxSide))) / 2; // a round thousands step
  [0, tickVal, tickVal * 2].forEach((tv) => {
    if (tv > maxSide) return;
    const dx = tv * scale;
    g += `<line class="grid-line" x1="${(centre + gutter / 2 + dx).toFixed(1)}" y1="${m.t}" x2="${(centre + gutter / 2 + dx).toFixed(1)}" y2="${baseY}"/>`;
    g += `<line class="grid-line" x1="${(centre - gutter / 2 - dx).toFixed(1)}" y1="${m.t}" x2="${(centre - gutter / 2 - dx).toFixed(1)}" y2="${baseY}"/>`;
    g += `<text class="tick-label" x="${(centre + gutter / 2 + dx).toFixed(1)}" y="${(baseY + 14).toFixed(1)}" text-anchor="middle">${esc(tv)}</text>`;
  });
  return openSvg(w, h) + g + '</svg>';
}

// ---- Horizontal ranked bars (regions) ----
export function rankedBars(items, { valueFmt = fmtNum, colorClass = 'bar' } = {}) {
  const max = Math.max(...items.map((d) => d.value));
  return items
    .map(
      (d) => `
      <li>
        <span class="rank-name">${esc(d.name)}</span>
        <span class="rank-bar-track"><span class="rank-bar ${colorClass}" style="width:${((d.value / max) * 100).toFixed(1)}%"></span></span>
        <span class="rank-val">${esc(valueFmt(d.value))}</span>
      </li>`,
    )
    .join('');
}

// ---- Stylised region map (hex-like tiles positioned by relative geography) ----
export function regionMap(regions, { valueFn, valueFmt }) {
  const w = 460;
  const h = 380;
  const max = Math.max(...regions.map(valueFn));
  // colour scale from light blue to deep blue
  const shade = (v) => {
    const t = v / max;
    const r = Math.round(127 + (27 - 127) * t);
    const g = Math.round(163 + (58 - 163) * t);
    const b = Math.round(217 + (107 - 217) * t);
    return `rgb(${r},${g},${b})`;
  };
  let g = `<rect x="0" y="0" width="${w}" height="${h}" fill="#eaf0f7" rx="8"/>`;
  regions.forEach((r) => {
    const v = valueFn(r);
    g += `<path class="region" d="${r.path}" fill="${shade(v)}"><title>${esc(r.name)}: ${esc(valueFmt(v))}</title></path>`;
    // centroid estimate for label: average of path coords
    const nums = (r.path.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    let cx = 0, cy = 0, cnt = 0;
    for (let i = 0; i + 1 < nums.length; i += 2) { cx += nums[i]; cy += nums[i + 1]; cnt++; }
    cx = cnt ? cx / cnt : w / 2;
    cy = cnt ? cy / cnt : h / 2;
    const contrast = v / max > 0.5 ? '#ffffff' : '#16233a';
    g += `<text class="region-label" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" text-anchor="middle" fill="${contrast}">${esc(r.name)}</text>`;
    g += `<text class="region-value" x="${cx.toFixed(0)}" y="${(cy + 12).toFixed(0)}" text-anchor="middle" fill="${contrast}">${esc(valueFmt(v))}</text>`;
  });
  return openSvg(w, h, 'chart map') + g + '</svg>';
}
