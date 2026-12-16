const DATASET = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  monthly: {
    '2024': [927746, 1062149, 1041861, 1066958, 1145499, 1197941, 1310756, 1339946, 1279258, 1193867, 1092067, 1228630],
    '2025': [1156012, 1022894, 984769, 1164539, 1306000, 1417096, 1481346, 1505220, 1394910, 1348993, 1199007, 1405860],
    '2026': [1188420, 1159690, 1088166, 1248651, 1382087, 1386575, 1525037, 1599660, 1427114, 1326997, null, null]
  },
  continents: [
    {
      id: 'ASEAN',
      label: 'ASEAN',
      alias: 'Asia Tenggara',
      y2024: 4650000,
      y2025: 5149484,
      y2026: 5342071,
      countries: [
        { name: 'Malaysia', y2024: 1883007, y2025: 2189550, y2026: 2316818 },
        { name: 'Singapura', y2024: 1112024, y2025: 1195672, y2026: 1238588 },
        { name: 'Timor Leste', y2024: 632921, y2025: 791096, y2026: 774280 },
        { name: 'Indonesia (Lintas/Paspor)', y2024: 467712, y2025: 521224, y2026: 565282 },
        { name: 'Filipina', y2024: 285000, y2025: 325000, y2026: 352000 },
        { name: 'Thailand', y2024: 240000, y2025: 268000, y2026: 289000 }
      ]
    },
    {
      id: 'ASIA',
      label: 'Asia (Non-ASEAN)',
      alias: 'Asia Timur, Selatan & Eurasia',
      y2024: 2680000,
      y2025: 2935300,
      y2026: 3199698,
      countries: [
        { name: 'Tiongkok (RRT)', y2024: 1008732, y2025: 1137883, y2026: 1340159 },
        { name: 'India', y2024: 583040, y2025: 604132, y2026: 594643 },
        { name: 'Korea Selatan', y2024: 364391, y2025: 419871, y2026: 394334 },
        { name: 'Jepang', y2024: 282000, y2025: 312000, y2026: 338000 },
        { name: 'Taiwan', y2024: 195000, y2025: 215000, y2026: 234000 },
        { name: 'Hong Kong', y2024: 120000, y2025: 142000, y2026: 170956 }
      ]
    },
    {
      id: 'EUROPE',
      label: 'Eropa',
      alias: 'Eropa Barat, Utara & Eurasia',
      y2024: 2040000,
      y2025: 2139727,
      y2026: 2064579,
      countries: [
        { name: 'Inggris (UK)', y2024: 336935, y2025: 355994, y2026: 348179 },
        { name: 'Prancis', y2024: 275000, y2025: 291000, y2026: 278400 },
        { name: 'Jerman', y2024: 268000, y2025: 279000, y2026: 261116 },
        { name: 'Belanda', y2024: 212000, y2025: 218000, y2026: 201737 },
        { name: 'Rusia', y2024: 145000, y2025: 178000, y2026: 200107 },
        { name: 'Italia & Spanyol', y2024: 198000, y2025: 205000, y2026: 198500 }
      ]
    },
    {
      id: 'OCEANIA',
      label: 'Oseania / Australia',
      alias: 'Australia & Pasifik',
      y2024: 1580000,
      y2025: 1744834,
      y2026: 1892404,
      countries: [
        { name: 'Australia', y2024: 1385177, y2025: 1464708, y2026: 1582535 },
        { name: 'Selandia Baru', y2024: 128000, y2025: 142000, y2026: 155400 },
        { name: 'Papua Nugini & Pasifik', y2024: 66823, y2025: 138126, y2026: 154469 }
      ]
    },
    {
      id: 'AMERICA',
      label: 'Amerika',
      alias: 'Amerika Utara & Selatan',
      y2024: 482000,
      y2025: 515593,
      y2026: 524668,
      countries: [
        { name: 'Amerika Serikat', y2024: 347826, y2025: 346583, y2026: 353007 },
        { name: 'Kanada', y2024: 82000, y2025: 94000, y2026: 97200 },
        { name: 'Brasil & Amerika Latin', y2024: 52174, y2025: 75010, y2026: 74461 }
      ]
    },
    {
      id: 'MENA',
      label: 'Timur Tengah',
      alias: 'GCC & Levant',
      y2024: 198000,
      y2025: 213175,
      y2026: 215049,
      countries: [
        { name: 'Arab Saudi', y2024: 96000, y2025: 104000, y2026: 106800 },
        { name: 'Uni Emirat Arab', y2024: 52000, y2025: 56000, y2026: 57100 },
        { name: 'Qatar, Kuwait & Lainnya', y2024: 50000, y2025: 53175, y2026: 51149 }
      ]
    },
    {
      id: 'AFRICA',
      label: 'Afrika',
      alias: 'Afrika Selatan, Utara & Sub-Sahara',
      y2024: 71000,
      y2025: 83666,
      y2026: 93928,
      countries: [
        { name: 'Afrika Selatan', y2024: 34000, y2025: 40200, y2026: 45800 },
        { name: 'Mesir & Afrika Utara', y2024: 19000, y2025: 22400, y2026: 25100 },
        { name: 'Nigeria, Kenya & Lainnya', y2024: 18000, y2025: 21066, y2026: 23028 }
      ]
    }
  ]
};

let activeYear = 'ALL';
let activeContinent = 'ALL';
let searchQuery = '';
let trendChartInstance = null;
let continentChartInstance = null;

const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);
const isDark = () => document.body.classList.contains('dark-mode');

function yearField(year) {
  if (year === '2024') return 'y2024';
  if (year === '2025') return 'y2025';
  return 'y2026';
}

function getContinentValue(c, year) {
  if (year === 'ALL') return c.y2026;
  return c[yearField(year)];
}

function setThemeButtonLabel(dark) {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.innerHTML = dark ? '☀️' : '🌙';
  btn.setAttribute('aria-label', dark ? 'Mode Terang' : 'Mode Gelap');
  btn.setAttribute('title', dark ? 'Mode Terang' : 'Mode Gelap');
  btn.setAttribute('aria-pressed', String(dark));
}

function applyTheme(dark) {
  document.body.classList.toggle('dark-mode', dark);
  setThemeButtonLabel(dark);
  try { localStorage.setItem('nusadata_theme', dark ? 'dark' : 'light'); } catch (_) {}
  renderCharts();
}

function renderKPIs() {
  const total2026 = DATASET.continents.reduce((s, c) => s + c.y2026, 0);
  const total2025 = DATASET.continents.reduce((s, c) => s + c.y2025, 0);
  const total2024 = DATASET.continents.reduce((s, c) => s + c.y2024, 0);
  const yoy = (((total2026 - total2025) / total2025) * 100).toFixed(2);
  const vs24 = (((total2026 - total2024) / total2024) * 100).toFixed(2);

  const peak2026 = Math.max(...DATASET.monthly['2026'].filter(v => v !== null));
  const topContinent = [...DATASET.continents].sort((a, b) => b.y2026 - a.y2026)[0];

  const kpis = [
    {
      label: activeYear === 'ALL' ? 'Total Kunjungan (2026 Jan–Okt)' : `Total Kawasan (${activeYear})`,
      value: fmt(activeYear === '2024' ? total2024 : activeYear === '2025' ? total2025 : total2026),
      trend: `${yoy >= 0 ? '+' : ''}${yoy}% vs 2025 | +${vs24}% vs 2024`
    },
    {
      label: 'Puncak Bulanan Tertinggi',
      value: fmt(peak2026),
      trend: 'Agustus 2026 (Peak Season)'
    },
    {
      label: 'Kawasan Terbesar',
      value: topContinent.label,
      trend: `${fmt(topContinent.y2026)} kunjungan (2026)`
    },
    {
      label: 'Cakupan Benua & Region',
      value: `${DATASET.continents.length} Kawasan`,
      trend: 'Amerika, Asia, Eropa, Australia, Afrika, Oseania'
    }
  ];

  document.getElementById('kpiGrid').innerHTML = kpis.map(k => `
    <div class="kpi">
      <small>${k.label}</small>
      <strong>${k.value}</strong>
      <span>${k.trend}</span>
    </div>
  `).join('');
}

function renderContinentCards() {
  const total2026 = DATASET.continents.reduce((s, c) => s + c.y2026, 0);
  const container = document.getElementById('continentCards');

  container.innerHTML = DATASET.continents.map(c => {
    const val = getContinentValue(c, activeYear);
    const yoy = (((c.y2026 - c.y2025) / c.y2025) * 100).toFixed(2);
    const share = ((c.y2026 / total2026) * 100).toFixed(1);
    const selected = activeContinent === c.id ? 'selected' : '';
    return `
      <div class="continent-card ${selected}" data-continent="${c.id}">
        <div class="top-row">
          <strong>${c.label}</strong>
          <span class="badge-yoy ${yoy >= 0 ? 'badge-up' : 'badge-down'}">${yoy >= 0 ? '+' : ''}${yoy}%</span>
        </div>
        <div class="num">${fmt(val)}</div>
        <div class="sub">${c.alias} • Pangsa ${share}%</div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.continent-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.continent;
      activeContinent = activeContinent === id ? 'ALL' : id;
      syncContinentButtons();
      renderAll();
    });
  });
}

function syncContinentButtons() {
  document.querySelectorAll('[data-continent-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.continentFilter === activeContinent);
  });
}

function renderTable() {
  const tbody = document.getElementById('detailTableBody');
  const rows = [];

  DATASET.continents.forEach(c => {
    if (activeContinent !== 'ALL' && c.id !== activeContinent) return;
    c.countries.forEach(ct => {
      if (searchQuery && !ct.name.toLowerCase().includes(searchQuery) && !c.label.toLowerCase().includes(searchQuery)) {
        return;
      }
      const yoy = (((ct.y2026 - ct.y2025) / ct.y2025) * 100);
      rows.push({
        country: ct.name,
        continent: c.label,
        y2024: ct.y2024,
        y2025: ct.y2025,
        y2026: ct.y2026,
        yoy
      });
    });
  });

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);">Tidak ada data yang cocok dengan filter.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.country}</strong></td>
      <td>${r.continent}</td>
      <td class="num-col">${fmt(r.y2024)}</td>
      <td class="num-col">${fmt(r.y2025)}</td>
      <td class="num-col"><strong>${fmt(r.y2026)}</strong></td>
      <td class="num-col">
        <span class="badge-yoy ${r.yoy >= 0 ? 'badge-up' : 'badge-down'}">
          ${r.yoy >= 0 ? '+' : ''}${r.yoy.toFixed(2)}%
        </span>
      </td>
    </tr>
  `).join('');
}

function drawFallbackTrend(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(rect.width, 280);
  const h = Math.max(rect.height, 220);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const pad = { top: 24, right: 14, bottom: 30, left: 50 };
  const pw = w - pad.left - pad.right;
  const ph = h - pad.top - pad.bottom;

  const years = activeYear === 'ALL' ? ['2024', '2025', '2026'] : [activeYear];
  const palette = { '2024': '#94a3b8', '2025': '#f59e0b', '2026': '#14b8a6' };
  const vals = years.flatMap(y => getMonthlySeriesForRegion(y).values.filter(v => v !== null));
  const minV = Math.min(...vals) * 0.92;
  const maxV = Math.max(...vals) * 1.04;

  ctx.strokeStyle = isDark() ? '#243247' : '#e2e8f0';
  ctx.fillStyle = isDark() ? '#94a3b8' : '#64748b';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = minV + ((maxV - minV) / 4) * i;
    const y = pad.top + ph - (ph * i) / 4;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + pw, y); ctx.stroke();
    ctx.fillText((v / 1e6).toFixed(2) + ' Jt', pad.left - 6, y + 4);
  }

  ctx.textAlign = 'center';
  DATASET.months.forEach((m, i) => {
    const x = pad.left + (pw / (DATASET.months.length - 1)) * i;
    ctx.fillText(m, x, h - 8);
  });

  years.forEach(yr => {
    const arr = getMonthlySeriesForRegion(yr).values;
    const pts = [];
    arr.forEach((v, i) => {
      if (v !== null) {
        pts.push({
          x: pad.left + (pw / (DATASET.months.length - 1)) * i,
          y: pad.top + ph - ((v - minV) / (maxV - minV)) * ph
        });
      }
    });
    if (!pts.length) return;
    ctx.strokeStyle = palette[yr];
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.stroke();
  });
}

function getCountrySeries() {
  const rows = [];
  DATASET.continents.forEach(c => {
    if (activeContinent !== 'ALL' && c.id !== activeContinent) return;
    c.countries.forEach(ct => rows.push(ct));
  });
  rows.sort((a, b) => b.y2026 - a.y2026);
  const topRows = activeContinent === 'ALL' ? rows.slice(0, 10) : rows;
  return {
    labels: topRows.map(r => r.name),
    y2024: topRows.map(r => r.y2024),
    y2025: topRows.map(r => r.y2025),
    y2026: topRows.map(r => r.y2026),
    rows: topRows
  };
}

function drawFallbackContinent(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(rect.width, 280);
  const h = Math.max(rect.height, 220);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const series = getCountrySeries();
  const labels = series.labels;
  const values = series.rows.map(r => activeYear === 'ALL' ? r.y2026 : r[yearField(activeYear)]);
  const maxV = Math.max(...values, 1) * 1.1;

  const pad = { top: 14, right: 16, bottom: 26, left: 122 };
  const pw = Math.max(w - pad.left - pad.right, 80);
  const ph = Math.max(h - pad.top - pad.bottom, 80);

  ctx.strokeStyle = isDark() ? '#243247' : '#e2e8f0';
  ctx.fillStyle = isDark() ? '#94a3b8' : '#64748b';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  for (let i = 0; i <= 3; i++) {
    const v = (maxV / 3) * i;
    const x = pad.left + (pw * i) / 3;
    ctx.beginPath(); ctx.moveTo(x, pad.top); ctx.lineTo(x, pad.top + ph); ctx.stroke();
    ctx.fillText((v / 1e6).toFixed(1) + ' Jt', x, h - 8);
  }

  const slot = ph / Math.max(labels.length, 1);
  const bh = Math.min(slot * 0.62, 22);
  labels.forEach((lbl, i) => {
    const val = values[i] || 0;
    const bw = (val / maxV) * pw;
    const y = pad.top + slot * i + (slot - bh) / 2;
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(pad.left, y, bw, bh);

    ctx.textAlign = 'right';
    ctx.fillStyle = isDark() ? '#94a3b8' : '#334155';
    const shortLbl = lbl.length > 18 ? lbl.slice(0, 17) + '…' : lbl;
    ctx.fillText(shortLbl, pad.left - 8, y + bh / 2 + 3);
  });
}


function getMonthlySeriesForRegion(yr) {
  const base = (DATASET.monthly && DATASET.monthly[yr]) ? DATASET.monthly[yr] : [];
  if (!activeContinent || activeContinent === 'ALL') {
    return { values: base, labelSuffix: '', regionName: 'Semua Kawasan' };
  }
  const cont = DATASET.continents.find(c => c.id === activeContinent);
  if (!cont) {
    return { values: base, labelSuffix: '', regionName: 'Semua Kawasan' };
  }
  const field = yearField(yr);
  const totalYear = DATASET.continents.reduce((s, c) => s + (c[field] || 0), 0) || 1;
  const ratio = (cont[field] || 0) / totalYear;
  const values = base.map(v => (v === null || v === undefined) ? null : Math.round(v * ratio));
  return { values, labelSuffix: ' • ' + cont.label, regionName: cont.label };
}

function renderCharts() {
  const trendCanvas = document.getElementById('trendChart');
  const contCanvas = document.getElementById('continentChart');

  if (trendChartInstance) trendChartInstance.destroy();
  if (continentChartInstance) continentChartInstance.destroy();

  if (typeof window.Chart !== 'undefined') {
    const tickColor = isDark() ? '#94a3b8' : '#64748b';
    const gridColor = isDark() ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)';
    const yearsToShow = activeYear === 'ALL' ? ['2024', '2025', '2026'] : [activeYear];
    const colors = { '2024': '#94a3b8', '2025': '#f59e0b', '2026': '#14b8a6' };

    const series = getCountrySeries();
    const contSuffix = activeContinent === 'ALL' ? '' : ` • ${(DATASET.continents.find(c => c.id === activeContinent) || {}).label || activeContinent}`;
    const trendDatasets = activeYear === 'ALL'
      ? [
          {
            label: '2024',
            data: series.y2024,
            borderColor: colors['2024'],
            backgroundColor: 'transparent',
            fill: false,
            borderWidth: 2.8,
            tension: 0.35,
            pointRadius: 3.5
          },
          {
            label: '2025',
            data: series.y2025,
            borderColor: colors['2025'],
            backgroundColor: 'transparent',
            fill: false,
            borderWidth: 2.8,
            tension: 0.35,
            pointRadius: 3.5
          },
          {
            label: '2026 (Jan–Okt)',
            data: series.y2026,
            borderColor: colors['2026'],
            backgroundColor: 'rgba(20, 184, 166, 0.16)',
            fill: true,
            borderWidth: 2.8,
            tension: 0.35,
            pointRadius: 3.5
          }
        ]
      : [
          {
            label: `Tahun ${activeYear}`,
            data: series[yearField(activeYear)],
            borderColor: colors[activeYear] || '#14b8a6',
            backgroundColor: 'rgba(20, 184, 166, 0.14)',
            fill: true,
            borderWidth: 2.8,
            tension: 0.35,
            pointRadius: 3.5
          }
        ];

    trendChartInstance = new Chart(trendCanvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: series.labels,
        datasets: trendDatasets
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        maintainAspectRatio: false,
        plugins: { legend: { display: true, position: 'top', labels: { color: tickColor, boxWidth: 18, padding: 14, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: tickColor }, grid: { color: gridColor } },
          y: { ticks: { color: tickColor, callback: v => (v / 1e6).toFixed(2) + ' Jt' }, grid: { color: gridColor } }
        }
      }
    });
    const labels = series.labels;
    const bar26 = '#14b8a6';
    const bar25 = '#f59e0b';
    const bar24 = '#94a3b8';

    const datasets = activeYear === 'ALL'
      ? [
          { label: '2024', data: series.y2024, backgroundColor: bar24, borderRadius: 5 },
          { label: '2025', data: series.y2025, backgroundColor: bar25, borderRadius: 5 },
          { label: '2026', data: series.y2026, backgroundColor: bar26, borderRadius: 5 }
        ]
      : [
          {
            label: `Tahun ${activeYear}`,
            data: series[yearField(activeYear)],
            backgroundColor: colors[activeYear] || bar26,
            borderRadius: 5
          }
        ];

    continentChartInstance = new Chart(contCanvas.getContext('2d'), {
      type: 'bar',
      data: { labels, datasets },
      options: {
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false,
        maintainAspectRatio: false,
        plugins: { legend: { display: true, position: 'top', labels: { color: tickColor, boxWidth: 18, padding: 14, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: tickColor, callback: v => (v / 1e6).toFixed(1) + ' Jt' }, grid: { color: gridColor } },
          y: { ticks: { color: tickColor }, grid: { color: gridColor } }
        }
      }
    });
  } else {
    drawFallbackTrend(trendCanvas);
    drawFallbackContinent(contCanvas);
  }
}

function renderAll() {
  renderKPIs();
  renderContinentCards();
  renderTable();
  renderCharts();
}

document.addEventListener('DOMContentLoaded', () => {
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('nusadata_theme') || 'light'; } catch (_) {}
  document.body.classList.toggle('dark-mode', savedTheme === 'dark');
  setThemeButtonLabel(savedTheme === 'dark');

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(!isDark()));

  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-year]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeYear = btn.dataset.year;
      document.querySelectorAll('[data-year]').forEach(b => b.classList.toggle('active', b === btn));
      renderAll();
    });
  });

  document.querySelectorAll('[data-continent-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeContinent = btn.dataset.continentFilter;
      syncContinentButtons();
      renderAll();
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderTable();
  });

  window.addEventListener('resize', () => {
    if (typeof window.Chart === 'undefined') {
      drawFallbackTrend(document.getElementById('trendChart'));
      drawFallbackContinent(document.getElementById('continentChart'));
    }
  });

  renderAll();
});
