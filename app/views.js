// views.js - View renderers for KasRumah

import { 
  totalIncome, 
  totalExpense, 
  spentByCategory, 
  spentByGroup, 
  CATEGORIES, 
  INCOME_CATEGORIES, 
  GROUP_TARGETS, 
  MONTH_LABEL, 
  newTransactionId 
} from "./data.js";
import { formatRupiah, formatTanggal, formatPersen, clamp, downloadCsv } from "./format.js";
import { drawDonut, drawBars, shortMillions, CATEGORY_COLORS } from "./charts.js";

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sumGoalsMonthly(goals) {
  if (!goals || !Array.isArray(goals)) return 0;
  return goals.reduce((acc, g) => acc + (Number(g.monthly) || 0), 0);
}

function getGroupCategoryMapping() {
  const map = {};
  for (const c of CATEGORIES) {
    if (!map[c.group]) map[c.group] = [];
    map[c.group].push(c.name);
  }
  return map;
}

// 1. Dashboard View
export function renderDashboard(root, state, handlers) {
  const income = totalIncome(state);
  const expense = totalExpense(state);
  const balance = income - expense;
  const savingsMonthly = sumGoalsMonthly(state.goals);
  const savingsPct = income > 0 ? (savingsMonthly / income) * 100 : 0;
  
  const incomeCount = state.transactions.filter(t => t.type === "income").length;
  const expenseCount = state.transactions.filter(t => t.type === "expense").length;
  
  const spentCat = spentByCategory(state);
  const spentGrp = spentByGroup(state);

  // Month-over-month comparison vs October 2026
  const octHist = (state.history || []).find(h => h.month === "2026-10") || (state.history || [])[(state.history || []).length - 1];
  const octExp = octHist ? Number(octHist.expense) || 0 : 16800000;
  const momDiffPct = octExp > 0 ? ((expense - octExp) / octExp) * 100 : 0;
  const momArrow = momDiffPct >= 0 ? "▲" : "▼";
  const momBadgeClass = momDiffPct > 0 ? "badge-over" : "badge-ok";
  const momChipText = `${momArrow} ${Math.abs(momDiffPct).toFixed(1).replace(".", ",")}% vs bulan lalu`;

  // Skor Kesehatan Keuangan computation
  const savingsRatio = income > 0 ? balance / income : 0;
  const ptsSavings = clamp((savingsRatio / 0.20) * 40, 0, 40);

  const kebOk = (spentGrp.Kebutuhan || 0) <= (income * 0.50);
  const keiOk = (spentGrp.Keinginan || 0) <= (income * 0.30);
  const tabOk = (spentGrp.Tabungan || 0) <= (income * 0.20);
  const ptsAdherence = (kebOk ? 10 : 0) + (keiOk ? 10 : 0) + (tabOk ? 10 : 0);

  let overBudgetCount = 0;
  for (const c of CATEGORIES) {
    const b = (state.budgets || []).find(x => x.category === c.name);
    const limit = b ? Number(b.limit) || 0 : 0;
    const spent = spentCat[c.name] || 0;
    if (spent > limit) overBudgetCount++;
  }
  const ptsBudget = Math.max(0, 20 - (overBudgetCount * 4));

  const ddGoal = (state.goals || []).find(g => g.name === "Dana Darurat");
  const ddSaved = ddGoal ? Number(ddGoal.saved) || 0 : 0;
  const ddTarget = ddGoal ? Number(ddGoal.target) || 1 : 1;
  const ddRatio = ddTarget > 0 ? ddSaved / ddTarget : 0;
  const ptsEmergency = ddRatio >= 0.5 ? 10 : (ddRatio >= 0.25 ? 5 : 0);

  const healthScore = Math.round(ptsSavings + ptsAdherence + ptsBudget + ptsEmergency);
  const healthGrade = healthScore >= 85 ? "A" : (healthScore >= 70 ? "B" : (healthScore >= 55 ? "C" : "D"));
  const healthVerdict = healthScore >= 85 
    ? "Keuangan keluarga sehat — pertahankan!" 
    : (healthScore >= 70 
      ? "Cukup sehat, ada 1–2 hal yang bisa diperbaiki." 
      : (healthScore >= 55 
        ? "Perlu perhatian — cek kategori yang melebihi anggaran." 
        : "Waspada — pengeluaran perlu segera dikendalikan."));
  
  // 50/30/20 Rule targets
  const ruleData = [
    { label: "Kebutuhan", targetPct: GROUP_TARGETS.Kebutuhan, targetAmt: (income * GROUP_TARGETS.Kebutuhan) / 100, actual: spentGrp.Kebutuhan || 0 },
    { label: "Keinginan", targetPct: GROUP_TARGETS.Keinginan, targetAmt: (income * GROUP_TARGETS.Keinginan) / 100, actual: spentGrp.Keinginan || 0 },
    { label: "Tabungan", targetPct: GROUP_TARGETS.Tabungan, targetAmt: (income * GROUP_TARGETS.Tabungan) / 100, actual: spentGrp.Tabungan || 0 }
  ];

  // Find group closest to limit
  let closestGroup = ruleData[0];
  let maxRatio = -1;
  for (const r of ruleData) {
    const ratio = r.targetAmt > 0 ? r.actual / r.targetAmt : 0;
    if (ratio > maxRatio) {
      maxRatio = ratio;
      closestGroup = r;
    }
  }
  const closestRemaining = closestGroup.targetAmt - closestGroup.actual;
  const insightText = closestRemaining >= 0 
    ? `Kelompok <strong>${closestGroup.label}</strong> paling mendekati batas (${formatPersen(maxRatio * 100)} terpakai), sisa anggaran ${formatRupiah(closestRemaining)}.`
    : `Kelompok <strong>${closestGroup.label}</strong> telah melewati batas anggaran sebesar ${formatRupiah(Math.abs(closestRemaining))}.`;

  // Last 5 transactions
  const sortedTx = [...state.transactions].sort((a, b) => {
    if (b.date !== a.date) return b.date.localeCompare(a.date);
    if (a.type !== b.type) return a.type === "income" ? 1 : -1;
    return b.id.localeCompare(a.id);
  }).slice(0, 5);

  // Unpaid bills due soon (dueDay >= 28)
  const dueSoonBills = (state.bills || []).filter(b => !b.paid && (Number(b.dueDay) || 0) >= 28);

  root.innerHTML = `
    <div class="page-head">
      <h1>Dashboard</h1>
      <p>Ringkasan keuangan keluarga — ${MONTH_LABEL} <span style="display:inline-block; margin-left:8px; padding:2px 8px; background:var(--bg-color); border:1px solid var(--border-color); border-radius:12px; font-size:0.85rem;">Pengeluaran Nov ${momDiffPct >= 0 ? 'naik' : 'turun'} ${formatPersen(Math.abs(momDiffPct))} vs Okt ${momDiffPct >= 0 ? '▲' : '▼'}</span></p>
    </div>

    <!-- Skor Kesehatan Keuangan Card -->
    <div class="card" style="background: linear-gradient(135deg, var(--primary-light) 0%, #f0fdf4 100%); border-color: rgba(20,83,45,0.3); margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 16px;">
        <div>
          <span class="badge badge-ok" style="font-size: 0.8rem; margin-bottom: 6px; display: inline-block;">Evaluasi Bulanan</span>
          <h2 style="font-size: 1.4rem; color: var(--primary-dark); margin: 0;">Skor Kesehatan Keuangan</h2>
          <p class="hint" style="margin-top: 4px;">Penilaian menyeluruh kondisi finansial keluarga bulan ini</p>
        </div>
        <div style="display: flex; align-items: center; gap: 16px; background: white; padding: 12px 20px; border-radius: var(--radius-md); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
          <div>
            <div style="font-size: 0.8rem; color: var(--muted-color); text-transform: uppercase; font-weight: 600;">Grade</div>
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--primary); line-height: 1;">${healthGrade}</div>
          </div>
          <div style="border-left: 1px solid var(--border-color); padding-left: 16px;">
            <div style="font-size: 0.8rem; color: var(--muted-color); text-transform: uppercase; font-weight: 600;">Skor Total</div>
            <div style="font-size: 1.8rem; font-weight: 800; color: var(--primary-dark); line-height: 1;">${healthScore}<span style="font-size: 1rem; color: var(--muted-color); font-weight: 500;">/100</span></div>
          </div>
        </div>
      </div>
      <div style="background: white; padding: 12px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 16px; font-weight: 600; color: var(--primary-dark);">
        💡 ${escapeHtml(healthVerdict)}
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; font-size: 0.88rem;">
        <div style="background: white; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="color: var(--muted-color);">Rasio Tabungan (40p)</div>
          <div style="font-weight: 700; color: var(--primary-dark);">${Math.round(ptsSavings)} / 40 poin <span class="hint">(${formatPersen(savingsRatio * 100)})</span></div>
        </div>
        <div style="background: white; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="color: var(--muted-color);">Kepatuhan 50/30/20 (30p)</div>
          <div style="font-weight: 700; color: var(--primary-dark);">${ptsAdherence} / 30 poin</div>
        </div>
        <div style="background: white; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="color: var(--muted-color);">Disiplin Anggaran (20p)</div>
          <div style="font-weight: 700; color: var(--primary-dark);">${ptsBudget} / 20 poin <span class="hint">(${overBudgetCount} kategori > limit)</span></div>
        </div>
        <div style="background: white; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="color: var(--muted-color);">Dana Darurat (10p)</div>
          <div style="font-weight: 700; color: var(--primary-dark);">${ptsEmergency} / 10 poin <span class="hint">(${formatPersen(ddRatio * 100)})</span></div>
        </div>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card income">
        <div class="stat-label">Pemasukan</div>
        <div class="stat-value">${formatRupiah(income)}</div>
        <div class="stat-sub">${incomeCount} transaksi</div>
      </div>
      <div class="stat-card expense">
        <div class="stat-label">Pengeluaran</div>
        <div class="stat-value">${formatRupiah(expense)}</div>
        <div class="stat-sub" style="display: flex; align-items: center; justify-content: space-between; margin-top: 4px;">
          <span>${expenseCount} transaksi</span>
          <span class="badge ${momDiffPct > 0 ? 'badge-over' : 'badge-ok'}" style="font-size: 0.75rem; padding: 2px 8px; border-radius: 12px;">${momChipText}</span>
        </div>
      </div>
      <div class="stat-card balance">
        <div class="stat-label">Sisa Kas</div>
        <div class="stat-value">${formatRupiah(balance)}</div>
        <div class="stat-sub">${formatPersen((balance / (income || 1)) * 100)} dari pemasukan · ${formatRupiah(savingsMonthly)} dialokasikan ke tabungan</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>Pengeluaran per Kategori</h2>
        <div class="donut-wrap">
          <div class="donut-chart-container">
            <canvas id="donut"></canvas>
          </div>
          <div class="legend">
            ${CATEGORIES.map(cat => {
              const amt = spentCat[cat.name] || 0;
              const pct = expense > 0 ? (amt / expense) * 100 : 0;
              const color = CATEGORY_COLORS[cat.name] || "#14532d";
              return `
                <div class="legend-item">
                  <div class="legend-label-group">
                    <span class="legend-dot" style="background-color: ${color};"></span>
                    <span>${escapeHtml(cat.name)}</span>
                  </div>
                  <div class="legend-value">${formatRupiah(amt)} <span class="hint">(${formatPersen(pct)})</span></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Aturan 50 / 30 / 20</h2>
        <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 16px;">
          ${ruleData.map(r => {
            const pct = r.targetAmt > 0 ? (r.actual / r.targetAmt) * 100 : 0;
            const clamped = clamp(pct, 0, 100);
            let fillClass = "rule-fill";
            let badgeClass = "badge-ok";
            let badgeText = "Aman";
            if (r.label === "Tabungan") {
              if (pct >= 100) { badgeText = "Tercapai"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
              else if (pct >= 80) { badgeText = "Aman"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
              else { badgeText = "Hampir habis"; badgeClass = "badge-warn"; fillClass = "rule-fill warn"; }
            } else {
              if (pct > 100) { badgeText = "Melebihi"; badgeClass = "badge-over"; fillClass = "rule-fill over"; }
              else if (pct >= 90) { badgeText = "Hampir habis"; badgeClass = "badge-warn"; fillClass = "rule-fill warn"; }
              else { badgeText = "Aman"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
            }
            return `
              <div class="rule-row">
                <div class="rule-head">
                  <span class="rule-label">${escapeHtml(r.label)} (${r.targetPct}%)</span>
                  <span class="rule-amounts">${formatRupiah(r.actual)} / ${formatRupiah(r.targetAmt)}</span>
                </div>
                <div class="rule-bar">
                  <div class="${fillClass}" style="width: ${clamped}%;"></div>
                </div>
                <div class="budget-meta">
                  <span class="hint">Realisasi: ${formatPersen(pct)}</span>
                  <span class="badge ${badgeClass}">${badgeText}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="insight">
          <span class="insight-icon">💡</span>
          <div>${insightText}</div>
        </div>
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <div class="card-head">
          <h2>Transaksi Terakhir</h2>
          <a class="btn btn-ghost btn-small" href="#/transaksi">Lihat semua →</a>
        </div>
        ${sortedTx.length === 0 ? '<div class="empty">Belum ada transaksi.</div>' : `
          <div class="tx-list">
            ${sortedTx.map(t => {
              const isInc = t.type === "income";
              return `
                <div class="tx-row" style="grid-template-columns: 80px 1fr 110px;">
                  <div class="tx-date">${formatTanggal(t.date)}</div>
                  <div class="tx-main">
                    <div class="tx-note">${escapeHtml(t.note)}</div>
                    <div class="tx-cat-wrap"><span class="tx-cat">${escapeHtml(t.category)}</span></div>
                  </div>
                  <div class="tx-amount ${isInc ? 'income' : 'expense'}">
                    ${isInc ? '+' : '-'}${formatRupiah(t.amount)}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </div>

      <div class="card">
        <div class="card-head">
          <h2>Target Tabungan</h2>
          <a class="btn btn-ghost btn-small" href="#/tabungan">Kelola →</a>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${(state.goals || []).map(g => {
            const saved = Number(g.saved) || 0;
            const target = Number(g.target) || 1;
            const pct = Math.min(100, (saved / target) * 100);
            return `
              <div style="background-color: var(--bg-color); padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <strong style="font-size: 0.9rem; color: var(--primary-dark);">${escapeHtml(g.name)}</strong>
                  <span style="font-weight: 700; color: var(--accent); font-size: 0.85rem;">${formatRupiah(saved)}</span>
                </div>
                <div class="goal-bar" style="margin-bottom: 4px;">
                  <div class="goal-fill" style="width: ${pct}%;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--muted-color);">
                  <span>Target: ${formatRupiah(target)}</span>
                  <span>${formatPersen(pct)}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2>Tagihan Jatuh Tempo</h2>
          <a class="btn btn-ghost btn-small" href="#/tagihan">Semua tagihan →</a>
        </div>
        ${dueSoonBills.length === 0 ? '<div class="empty">Semua tagihan bulan ini sudah lunas.</div>' : `
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${dueSoonBills.map(b => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background-color: var(--bg-color); border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                <div>
                  <strong style="font-size: 0.88rem; color: var(--primary-dark);">${escapeHtml(b.name)}</strong>
                  <div style="font-size: 0.78rem; color: var(--muted-color);">tgl ${b.dueDay} ${MONTH_LABEL.split(' ')[0]}</div>
                </div>
                <div style="font-weight: 700; color: var(--danger); font-size: 0.88rem;">${formatRupiah(b.amount)}</div>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    </div>
  `;

  // Draw Donut Chart
  setTimeout(() => {
    const canvas = root.querySelector("#donut");
    if (canvas) {
      const segments = CATEGORIES.map(c => ({
        label: c.name,
        value: spentCat[c.name] || 0,
        color: CATEGORY_COLORS[c.name] || "#14532d"
      }));
      drawDonut(canvas, segments);
    }
  }, 0);
}

// 2. Transaksi View
export function renderTransaksi(root, state, handlers) {
  const income = totalIncome(state);
  const expense = totalExpense(state);
  const balance = income - expense;

  root.innerHTML = `
    <div class="page-head">
      <h1>Transaksi</h1>
      <p>Semua pemasukan dan pengeluaran — ${MONTH_LABEL}</p>
    </div>

    <div class="card" style="background-color: var(--primary-light); border-color: rgba(20,83,45,0.2);">
      <div class="summary-line" style="border-bottom: none; font-weight: 600;">
        <span>Pemasukan: <span style="color: var(--success);">${formatRupiah(income)}</span></span>
        <span>Pengeluaran: <span style="color: var(--danger);">${formatRupiah(expense)}</span></span>
        <span>Sisa: <span style="color: var(--primary-dark);">${formatRupiah(balance)}</span></span>
      </div>
    </div>

    <div class="card">
      <h2 id="form-title">Tambah Transaksi Baru</h2>
      <form id="tx-form" class="form-grid">
        <input type="hidden" id="tx-edit-id" value="">
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="tx-type">Jenis Transaksi</label>
            <select id="tx-type">
              <option value="expense">Pengeluaran</option>
              <option value="income">Pemasukan</option>
            </select>
          </div>
          <div class="form-group">
            <label for="tx-category">Kategori</label>
            <select id="tx-category"></select>
          </div>
        </div>
        <div class="grid-3" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="tx-amount">Jumlah (Rp)</label>
            <input type="number" id="tx-amount" min="1" placeholder="contoh: 250000">
          </div>
          <div class="form-group">
            <label for="tx-date">Tanggal</label>
            <input type="date" id="tx-date" value="2026-11-28">
          </div>
          <div class="form-group">
            <label for="tx-note">Keterangan / Catatan</label>
            <input type="text" id="tx-note" maxlength="80" placeholder="contoh: Belanja pasar mingguan">
          </div>
        </div>
        <div id="tx-error" class="form-note" style="color: var(--danger); display: none; font-weight: 600;"></div>
        <div class="form-actions">
          <button type="submit" id="tx-submit-btn" class="btn btn-primary">Simpan Transaksi</button>
          <button type="button" id="tx-cancel-btn" class="btn btn-ghost" style="display: none;">Batal</button>
        </div>
      </form>
    </div>

    <div class="filter-row">
      <div class="filter-controls">
        <select id="filter-type">
          <option value="all">Semua Jenis</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
        <select id="filter-category">
          <option value="all">Semua Kategori</option>
          ${INCOME_CATEGORIES.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
          ${CATEGORIES.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("")}
        </select>
        <input type="search" id="filter-search" placeholder="Cari catatan…">
      </div>
      <div class="filter-summary" id="filter-count-label">Menampilkan semua transaksi</div>
    </div>

    <div class="card">
      <div class="card-head">
        <h2>Daftar Transaksi</h2>
        <button type="button" id="export-csv-btn" class="btn btn-ghost btn-small">Unduh CSV</button>
      </div>
      <div id="tx-container"></div>
    </div>
  `;

  const typeSelect = root.querySelector("#tx-type");
  const categorySelect = root.querySelector("#tx-category");
  const form = root.querySelector("#tx-form");
  const editIdInput = root.querySelector("#tx-edit-id");
  const formTitle = root.querySelector("#form-title");
  const submitBtn = root.querySelector("#tx-submit-btn");
  const cancelBtn = root.querySelector("#tx-cancel-btn");
  const errorDiv = root.querySelector("#tx-error");

  const filterType = root.querySelector("#filter-type");
  const filterCat = root.querySelector("#filter-category");
  const filterSearch = root.querySelector("#filter-search");
  const filterCountLabel = root.querySelector("#filter-count-label");
  const txContainer = root.querySelector("#tx-container");

  function getFilteredTransactions() {
    const fType = filterType.value;
    const fCat = filterCat.value;
    const fSearch = (filterSearch.value || "").toLowerCase().trim();

    const filtered = state.transactions.filter(t => {
      if (fType !== "all" && t.type !== fType) return false;
      if (fCat !== "all" && t.category !== fCat) return false;
      if (fSearch && !t.note.toLowerCase().includes(fSearch) && !t.category.toLowerCase().includes(fSearch)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      if (a.type !== b.type) return a.type === "income" ? 1 : -1;
      return b.id.localeCompare(a.id);
    });

    return filtered;
  }

  function updateCategoryOptions(type) {
    categorySelect.innerHTML = "";
    const list = type === "income" ? INCOME_CATEGORIES : CATEGORIES.map(c => c.name);
    for (const item of list) {
      const opt = document.createElement("option");
      opt.value = item;
      opt.textContent = item;
      categorySelect.appendChild(opt);
    }
  }

  typeSelect.addEventListener("change", () => {
    updateCategoryOptions(typeSelect.value);
  });
  updateCategoryOptions("expense");

  function renderList() {
    const filtered = getFilteredTransactions();
    filterCountLabel.textContent = `Menampilkan ${filtered.length} dari ${state.transactions.length} transaksi`;

    if (filtered.length === 0) {
      txContainer.innerHTML = '<div class="empty">Tidak ada transaksi yang cocok.</div>';
      return;
    }

    txContainer.innerHTML = `
      <div class="tx-list">
        ${filtered.map(t => {
          const isInc = t.type === "income";
          return `
            <div class="tx-row" data-id="${escapeHtml(t.id)}">
              <div class="tx-date">${formatTanggal(t.date)}</div>
              <div class="tx-main">
                <div class="tx-note">${escapeHtml(t.note)}</div>
                <div class="tx-cat-wrap"><span class="tx-cat">${escapeHtml(t.category)}</span></div>
              </div>
              <div class="tx-amount ${isInc ? 'income' : 'expense'}">
                ${isInc ? '+' : '-'}${formatRupiah(t.amount)}
              </div>
              <div class="tx-actions">
                <button type="button" class="btn btn-ghost btn-small edit-btn" data-id="${escapeHtml(t.id)}">Edit</button>
                <button type="button" class="btn btn-danger btn-small delete-btn" data-id="${escapeHtml(t.id)}">Hapus</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    // Attach row action listeners
    txContainer.querySelectorAll(".edit-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const tx = state.transactions.find(x => x.id === id);
        if (!tx) return;
        editIdInput.value = tx.id;
        typeSelect.value = tx.type;
        updateCategoryOptions(tx.type);
        categorySelect.value = tx.category;
        root.querySelector("#tx-amount").value = tx.amount;
        root.querySelector("#tx-date").value = tx.date;
        root.querySelector("#tx-note").value = tx.note;
        formTitle.textContent = "Edit Transaksi";
        submitBtn.textContent = "Simpan Perubahan";
        cancelBtn.style.display = "inline-flex";
        form.scrollIntoView({ behavior: "smooth" });
      });
    });

    txContainer.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        if (window.confirm("Hapus transaksi ini?")) {
          handlers.onDeleteTransaction(id);
        }
      });
    });
  }

  filterType.addEventListener("change", renderList);
  filterCat.addEventListener("change", renderList);
  filterSearch.addEventListener("input", renderList);

  root.querySelector("#export-csv-btn").addEventListener("click", () => {
    const filtered = getFilteredTransactions();
    const header = ["Tanggal", "Kategori", "Deskripsi", "Jumlah (Rp)", "Jenis"];
    const rows = filtered.map(t => [
      t.date,
      t.category,
      t.note,
      t.amount,
      t.type === "income" ? "Pemasukan" : "Pengeluaran"
    ]);
    downloadCsv("transaksi-kasrumah.csv", header, rows);
  });

  cancelBtn.addEventListener("click", () => {
    editIdInput.value = "";
    form.reset();
    updateCategoryOptions("expense");
    formTitle.textContent = "Tambah Transaksi Baru";
    submitBtn.textContent = "Simpan Transaksi";
    cancelBtn.style.display = "none";
    errorDiv.style.display = "none";
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    errorDiv.style.display = "none";

    const type = typeSelect.value;
    const category = categorySelect.value;
    const amount = Number(root.querySelector("#tx-amount").value);
    const date = root.querySelector("#tx-date").value;
    const note = root.querySelector("#tx-note").value.trim();
    const editId = editIdInput.value;

    if (!amount || amount <= 0) {
      errorDiv.textContent = "Jumlah transaksi harus lebih besar dari 0.";
      errorDiv.style.display = "block";
      return;
    }
    if (!category) {
      errorDiv.textContent = "Pilih kategori transaksi.";
      errorDiv.style.display = "block";
      return;
    }
    if (!date) {
      errorDiv.textContent = "Pilih tanggal transaksi.";
      errorDiv.style.display = "block";
      return;
    }
    if (!note) {
      errorDiv.textContent = "Keterangan catatan tidak boleh kosong.";
      errorDiv.style.display = "block";
      return;
    }

    const txPayload = { type, category, amount, date, note };

    if (editId) {
      handlers.onUpdateTransaction(editId, txPayload);
    } else {
      handlers.onAddTransaction(txPayload);
    }
  });

  renderList();
}

// 3. Anggaran View
export function renderAnggaran(root, state, handlers) {
  const income = totalIncome(state);
  const spentCat = spentByCategory(state);
  const spentGrp = spentByGroup(state);

  const ruleData = [
    { label: "Kebutuhan", targetPct: GROUP_TARGETS.Kebutuhan, targetAmt: (income * GROUP_TARGETS.Kebutuhan) / 100, actual: spentGrp.Kebutuhan || 0 },
    { label: "Keinginan", targetPct: GROUP_TARGETS.Keinginan, targetAmt: (income * GROUP_TARGETS.Keinginan) / 100, actual: spentGrp.Keinginan || 0 },
    { label: "Tabungan", targetPct: GROUP_TARGETS.Tabungan, targetAmt: (income * GROUP_TARGETS.Tabungan) / 100, actual: spentGrp.Tabungan || 0 }
  ];

  // Least remaining headroom
  let leastGroup = ruleData[0];
  let minHeadroom = ruleData[0].targetAmt - ruleData[0].actual;
  for (const r of ruleData) {
    const headroom = r.targetAmt - r.actual;
    if (headroom < minHeadroom) {
      minHeadroom = headroom;
      leastGroup = r;
    }
  }
  const ruleInsight = minHeadroom >= 0
    ? `Kelompok dengan sisa anggaran paling sedikit adalah <strong>${leastGroup.label}</strong> dengan sisa ${formatRupiah(minHeadroom)}.`
    : `Kelompok <strong>${leastGroup.label}</strong> telah defisit sebesar ${formatRupiah(Math.abs(minHeadroom))}.`;

  // Total remaining budget across categories
  let totalLimit = 0;
  let totalSpent = 0;
  for (const c of CATEGORIES) {
    const b = (state.budgets || []).find(x => x.category === c.name);
    const limit = b ? Number(b.limit) || 0 : 0;
    const spent = spentCat[c.name] || 0;
    totalLimit += limit;
    totalSpent += spent;
  }
  const totalRemainingBudget = totalLimit - totalSpent;

  root.innerHTML = `
    <div class="page-head">
      <h1>Anggaran</h1>
      <p>Batas belanja tiap kategori — aturan 50/30/20 dari pemasukan.</p>
    </div>

    <div class="card">
      <h2>Aturan 50 / 30 / 20</h2>
      <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 16px;">
        ${ruleData.map(r => {
          const pct = r.targetAmt > 0 ? (r.actual / r.targetAmt) * 100 : 0;
          const clamped = clamp(pct, 0, 100);
          let fillClass = "rule-fill";
          let badgeClass = "badge-ok";
          let badgeText = "Aman";
          if (r.label === "Tabungan") {
            if (pct >= 100) { badgeText = "Tercapai"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
            else if (pct >= 80) { badgeText = "Aman"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
            else { badgeText = "Hampir habis"; badgeClass = "badge-warn"; fillClass = "rule-fill warn"; }
          } else {
            if (pct > 100) { badgeText = "Melebihi"; badgeClass = "badge-over"; fillClass = "rule-fill over"; }
            else if (pct >= 90) { badgeText = "Hampir habis"; badgeClass = "badge-warn"; fillClass = "rule-fill warn"; }
            else { badgeText = "Aman"; badgeClass = "badge-ok"; fillClass = "rule-fill"; }
          }
          return `
            <div class="rule-row">
              <div class="rule-head">
                <span class="rule-label">${escapeHtml(r.label)} (${r.targetPct}%)</span>
                <span class="rule-amounts">${formatRupiah(r.actual)} / ${formatRupiah(r.targetAmt)}</span>
              </div>
              <div class="rule-bar">
                <div class="${fillClass}" style="width: ${clamped}%;"></div>
              </div>
              <div class="budget-meta">
                <span class="hint">Realisasi: ${formatPersen(pct)}</span>
                <span class="badge ${badgeClass}">${badgeText}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div class="insight">
        <span class="insight-icon">💡</span>
        <div>${ruleInsight}</div>
      </div>
    </div>

    <div class="card">
      <h2>Anggaran per Kategori</h2>
      <div style="display: flex; flex-direction: column; gap: 20px;">
        ${CATEGORIES.map(c => {
          const b = (state.budgets || []).find(x => x.category === c.name);
          const limit = b ? Number(b.limit) || 0 : 0;
          const spent = spentCat[c.name] || 0;
          const pct = limit > 0 ? (spent / limit) * 100 : (spent > 0 ? 100 : 0);
          const clamped = clamp(pct, 0, 100);
          const remaining = limit - spent;
          const isOver = spent > limit;
          const isHabis = spent === limit;
          const isHampir = pct >= 90 && !isOver && !isHabis;
          const badgeClass = isOver ? "badge-over" : ((isHabis || isHampir) ? "badge-warn" : "badge-ok");
          const badgeText = isOver ? "Melebihi" : (isHabis ? "Habis" : (isHampir ? "Hampir habis" : "Aman"));
          const fillClass = isOver ? "budget-fill over" : ((isHabis || isHampir) ? "budget-fill warn" : "budget-fill");

          return `
            <div class="budget-row" data-category="${escapeHtml(c.name)}">
              <div class="budget-head">
                <div>
                  <strong class="budget-name">${escapeHtml(c.name)}</strong>
                  <span class="tx-cat" style="margin-left: 8px;">${escapeHtml(c.group)}</span>
                </div>
                <div class="budget-amounts">
                  <strong>${formatRupiah(spent)}</strong> / ${formatRupiah(limit)}
                </div>
              </div>
              <div class="budget-bar">
                <div class="${fillClass}" style="width: ${clamped}%;"></div>
              </div>
              <div class="budget-meta">
                <span>Terpakai ${formatPersen(pct)} · Sisa ${formatRupiah(remaining)}</span>
                <span class="badge ${badgeClass}">${badgeText}</span>
              </div>
              <div style="display: flex; gap: 8px; align-items: center; margin-top: 8px;">
                <input type="number" class="limit-input" value="${limit}" min="0" aria-label="Batas anggaran ${escapeHtml(c.name)}" style="max-width: 180px; padding: 6px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-size: 0.9rem;">
                <button type="button" class="btn btn-primary btn-small save-limit-btn">Simpan</button>
                <span class="limit-error form-note" style="color: var(--danger); display: none;"></span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="insight">
      <span class="insight-icon">💡</span>
      <div>Total sisa anggaran seluruh kategori adalah <strong>${formatRupiah(totalRemainingBudget)}</strong> dari total batas anggaran ${formatRupiah(totalLimit)}.</div>
    </div>
  `;

  root.querySelectorAll(".budget-row").forEach(row => {
    const cat = row.getAttribute("data-category");
    const input = row.querySelector(".limit-input");
    const saveBtn = row.querySelector(".save-limit-btn");
    const errSpan = row.querySelector(".limit-error");

    saveBtn.addEventListener("click", () => {
      errSpan.style.display = "none";
      const newLimit = Number(input.value);
      if (isNaN(newLimit) || newLimit < 0) {
        errSpan.textContent = "Batas anggaran tidak boleh negatif.";
        errSpan.style.display = "inline";
        return;
      }
      handlers.onUpdateBudget(cat, newLimit);
    });
  });
}

// 4. Tabungan View
export function renderTabungan(root, state, handlers) {
  const goals = state.goals || [];
  const totalSaved = goals.reduce((acc, g) => acc + (Number(g.saved) || 0), 0);
  const totalTarget = goals.reduce((acc, g) => acc + (Number(g.target) || 0), 0);
  const totalPct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
  const savingsMonthly = sumGoalsMonthly(goals);

  root.innerHTML = `
    <div class="page-head">
      <h1>Tabungan</h1>
      <p>Target menabung keluarga.</p>
    </div>

    <div class="card" style="background-color: var(--accent-light); border-color: rgba(217,119,6,0.3);">
      <div class="summary-line" style="border-bottom: none; font-weight: 600; color: #78350f;">
        <span>Terkumpul: <strong>${formatRupiah(totalSaved)}</strong> dari target ${formatRupiah(totalTarget)} (${formatPersen(totalPct)})</span>
        <span>Ditabung bulan ini: <strong>${formatRupiah(savingsMonthly)}</strong></span>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
      ${goals.length === 0 ? '<div class="card empty">Belum ada target tabungan.</div>' : goals.map(g => {
        const saved = Number(g.saved) || 0;
        const target = Number(g.target) || 1;
        const pct = Math.min(100, (saved / target) * 100);
        return `
          <div class="goal-card" data-id="${escapeHtml(g.id)}">
            <div class="goal-header">
              <div class="goal-title">
                <h3>${escapeHtml(g.name)}</h3>
                <p class="hint">${escapeHtml(g.note || "")}</p>
              </div>
              <div class="goal-target-info">
                <div class="goal-saved">${formatRupiah(saved)}</div>
                <div class="goal-target">dari ${formatRupiah(target)}</div>
              </div>
            </div>
            <div class="goal-bar">
              <div class="goal-fill" style="width: ${pct}%;"></div>
            </div>
            <div class="goal-meta">
              <span>Alokasi bulanan: <strong>${formatRupiah(g.monthly)}/bulan</strong></span>
              <span>Pencapaian: <strong>${formatPersen(pct)}</strong></span>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; margin-top: 4px; padding-top: 10px; border-top: 1px solid var(--border-color);">
              <div style="display: flex; gap: 8px; align-items: center;">
                <input type="number" class="fund-input" min="1000" placeholder="Tambah dana (Rp)" style="padding: 6px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-size: 0.9rem; max-width: 160px;">
                <button type="button" class="btn btn-primary btn-small add-fund-btn">Tambah Dana</button>
              </div>
              <button type="button" class="btn btn-danger btn-small delete-goal-btn">Hapus Target</button>
            </div>
            <div class="goal-error form-note" style="color: var(--danger); display: none;"></div>
          </div>
        `;
      }).join("")}
    </div>

    <div class="card">
      <h2>Buat Target Tabungan Baru</h2>
      <form id="goal-form" class="form-grid">
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="goal-name">Nama Target</label>
            <input type="text" id="goal-name" placeholder="contoh: Renovasi Dapur" required>
          </div>
          <div class="form-group">
            <label for="goal-target">Target Dana (Rp)</label>
            <input type="number" id="goal-target" min="1000" placeholder="contoh: 15000000" required>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="goal-saved">Sudah Terkumpul (Rp)</label>
            <input type="number" id="goal-saved" min="0" value="0" required>
          </div>
          <div class="form-group">
            <label for="goal-monthly">Alokasi Bulanan (Rp)</label>
            <input type="number" id="goal-monthly" min="0" placeholder="contoh: 500000" required>
          </div>
        </div>
        <div id="goal-form-error" class="form-note" style="color: var(--danger); display: none; font-weight: 600;"></div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Buat Target</button>
        </div>
      </form>
    </div>
  `;

  root.querySelectorAll(".goal-card").forEach(card => {
    const id = card.getAttribute("data-id");
    const fundInput = card.querySelector(".fund-input");
    const addBtn = card.querySelector(".add-fund-btn");
    const delBtn = card.querySelector(".delete-goal-btn");
    const errSpan = card.querySelector(".goal-error");

    addBtn.addEventListener("click", () => {
      errSpan.style.display = "none";
      const amt = Number(fundInput.value);
      if (isNaN(amt) || amt <= 0) {
        errSpan.textContent = "Masukkan jumlah dana yang valid (> 0).";
        errSpan.style.display = "block";
        return;
      }
      handlers.onAddGoalFunds(id, amt);
    });

    delBtn.addEventListener("click", () => {
      if (window.confirm("Hapus target tabungan ini?")) {
        handlers.onDeleteGoal(id);
      }
    });
  });

  const goalForm = root.querySelector("#goal-form");
  const goalErr = root.querySelector("#goal-form-error");

  goalForm.addEventListener("submit", e => {
    e.preventDefault();
    goalErr.style.display = "none";

    const name = root.querySelector("#goal-name").value.trim();
    const target = Number(root.querySelector("#goal-target").value);
    const saved = Number(root.querySelector("#goal-saved").value);
    const monthly = Number(root.querySelector("#goal-monthly").value);

    if (!name) {
      goalErr.textContent = "Nama target tidak boleh kosong.";
      goalErr.style.display = "block";
      return;
    }
    if (isNaN(target) || target <= 0) {
      goalErr.textContent = "Target dana harus lebih besar dari 0.";
      goalErr.style.display = "block";
      return;
    }
    if (isNaN(saved) || saved < 0) {
      goalErr.textContent = "Dana terkumpul tidak boleh negatif.";
      goalErr.style.display = "block";
      return;
    }
    if (isNaN(monthly) || monthly < 0) {
      goalErr.textContent = "Alokasi bulanan tidak boleh negatif.";
      goalErr.style.display = "block";
      return;
    }

    const newId = "g-u-" + Date.now();
    handlers.onAddGoal({ id: newId, name, target, saved, monthly, note: "Target baru" });
  });
}

// 5. Laporan View
export function renderLaporan(root, state, handlers) {
  const novemberIncome = totalIncome(state);
  const novemberExpense = totalExpense(state);
  const novemberBalance = novemberIncome - novemberExpense;

  const history = state.history || [];
  const allMonths = [
    ...history,
    { month: "2026-11", label: "Nov 2026", income: novemberIncome, expense: novemberExpense }
  ];

  // Totals for history table
  let sumIncome = 0;
  let sumExpense = 0;
  let sumBalance = 0;

  const monthRowsData = allMonths.map(m => {
    const inc = Number(m.income) || 0;
    const exp = Number(m.expense) || 0;
    const bal = inc - exp;
    const savingsRatio = inc > 0 ? (bal / inc) * 100 : 0;
    sumIncome += inc;
    sumExpense += exp;
    sumBalance += bal;
    return { ...m, inc, exp, bal, savingsRatio };
  });

  const avgExpense = sumExpense / allMonths.length;

  // Find month with max balance
  let maxBalMonth = monthRowsData[0];
  for (const m of monthRowsData) {
    if (m.bal > maxBalMonth.bal) {
      maxBalMonth = m;
    }
  }

  // Category summary for November
  const spentCat = spentByCategory(state);
  let maxCatName = "-";
  let maxCatAmount = 0;
  for (const [cat, amt] of Object.entries(spentCat)) {
    if (amt > maxCatAmount) {
      maxCatAmount = amt;
      maxCatName = cat;
    }
  }
  const maxCatPct = novemberExpense > 0 ? (maxCatAmount / novemberExpense) * 100 : 0;

  root.innerHTML = `
    <div class="page-head">
      <h1>Laporan Bulanan</h1>
      <p>Pemasukan vs pengeluaran Juni–November 2026.</p>
    </div>

    <div class="card">
      <h2>Arus Kas 6 Bulan Terakhir</h2>
      <div class="bar-chart-wrap" style="position: relative; height: 260px; margin-bottom: 16px;">
        <canvas id="bars" style="width: 100%; height: 240px;"></canvas>
      </div>
      <div style="display: flex; justify-content: center; gap: 20px; font-size: 0.88rem; font-weight: 500;">
        <div style="display: flex; align-items: center; gap: 6px;"><span style="width: 12px; height: 12px; background-color: #14532d; display: inline-block; border-radius: 3px;"></span> Pemasukan</div>
        <div style="display: flex; align-items: center; gap: 6px;"><span style="width: 12px; height: 12px; background-color: #b3261e; display: inline-block; border-radius: 3px;"></span> Pengeluaran</div>
      </div>
    </div>

    <div class="insight">
      <span class="insight-icon">💡</span>
      <div>
        <p><strong>Analisis Laporan:</strong></p>
        <ul style="margin-left: 20px; margin-top: 4px; display: flex; flex-direction: column; gap: 4px;">
          <li>Kategori pengeluaran terbesar bulan ini adalah <strong>${escapeHtml(maxCatName)}</strong> sebesar ${formatRupiah(maxCatAmount)} (${formatPersen(maxCatPct)} dari total pengeluaran).</li>
          <li>Bulan dengan sisa kas terbesar selama 6 bulan terakhir adalah <strong>${escapeHtml(maxBalMonth.label)}</strong> sebesar ${formatRupiah(maxBalMonth.bal)}.</li>
          <li>Rata-rata pengeluaran bulanan selama 6 bulan terakhir adalah <strong>${formatRupiah(avgExpense)}</strong> per bulan.</li>
        </ul>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h2>Ringkasan per Bulan (Juni – November 2026)</h2>
        <button type="button" id="export-laporan-csv-btn" class="btn btn-ghost btn-small">Unduh CSV</button>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Bulan</th>
              <th>Pemasukan</th>
              <th>Pengeluaran</th>
              <th>Sisa Kas</th>
              <th>Rasio Tabungan</th>
            </tr>
          </thead>
          <tbody>
            ${monthRowsData.map(m => `
              <tr>
                <td><strong>${escapeHtml(m.label)}</strong></td>
                <td>${formatRupiah(m.inc)}</td>
                <td>${formatRupiah(m.exp)}</td>
                <td><span style="color: ${m.bal >= 0 ? 'var(--success)' : 'var(--danger)'};">${formatRupiah(m.bal)}</span></td>
                <td>${formatPersen(m.savingsRatio)}</td>
              </tr>
            `).join("")}
          </tbody>
          <tfoot>
            <tr class="total-row">
              <td>Total 6 Bulan</td>
              <td>${formatRupiah(sumIncome)}</td>
              <td>${formatRupiah(sumExpense)}</td>
              <td>${formatRupiah(sumBalance)}</td>
              <td>${formatPersen(sumIncome > 0 ? (sumBalance / sumIncome) * 100 : 0)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>Ringkasan per Kategori (November 2026)</h2>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Kelompok</th>
              <th>Anggaran</th>
              <th>Realisasi</th>
              <th>Sisa</th>
              <th>Terpakai</th>
            </tr>
          </thead>
          <tbody>
            ${(() => {
              let totLimit = 0;
              let totSpent = 0;
              return CATEGORIES.map(c => {
                const b = (state.budgets || []).find(x => x.category === c.name);
                const limit = b ? Number(b.limit) || 0 : 0;
                const spent = spentCat[c.name] || 0;
                const remaining = limit - spent;
                const pct = limit > 0 ? (spent / limit) * 100 : (spent > 0 ? 100 : 0);
                totLimit += limit;
                totSpent += spent;
                return `
                  <tr>
                    <td><strong>${escapeHtml(c.name)}</strong></td>
                    <td><span class="tx-cat">${escapeHtml(c.group)}</span></td>
                    <td>${formatRupiah(limit)}</td>
                    <td>${formatRupiah(spent)}</td>
                    <td><span style="color: ${remaining >= 0 ? 'var(--text-color)' : 'var(--danger)'};">${formatRupiah(remaining)}</span></td>
                    <td>${formatPersen(pct)}</td>
                  </tr>
                `;
              }).join("") + `
                <tr class="total-row">
                  <td colspan="2">Total Kategori</td>
                  <td>${formatRupiah(totLimit)}</td>
                  <td>${formatRupiah(totSpent)}</td>
                  <td>${formatRupiah(totLimit - totSpent)}</td>
                  <td>${formatPersen(totLimit > 0 ? (totSpent / totLimit) * 100 : 0)}</td>
                </tr>
              `;
            })()}
          </tbody>
        </table>
      </div>
    </div>
  `;

  root.querySelector("#export-laporan-csv-btn").addEventListener("click", () => {
    const header = ["Bulan", "Pemasukan (Rp)", "Pengeluaran (Rp)", "Sisa Kas (Rp)", "Rasio Tabungan (%)"];
    const rows = monthRowsData.map(m => [
      m.label,
      m.inc,
      m.exp,
      m.bal,
      m.savingsRatio.toFixed(1)
    ]);
    downloadCsv("kasrumah-laporan-bulanan.csv", header, rows);
  });

  // Draw Bars Chart
  setTimeout(() => {
    const canvas = root.querySelector("#bars");
    if (canvas) {
      drawBars(canvas, monthRowsData);
    }
  }, 0);
}
