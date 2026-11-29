// views2.js - Kalkulator & Tagihan view renderers for KasRumah

import { 
  totalIncome, 
  spentByGroup, 
  billsSummary, 
  UMP_2026, 
  UMP_SOURCE, 
  MONTH_LABEL 
} from "./data.js";
import { formatRupiah, formatTanggal, formatPersen } from "./format.js";

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function renderKalkulator(root, state, handlers) {
  const currentIncome = totalIncome(state) || 22000000;
  const spentGrp = spentByGroup(state);

  root.innerHTML = `
    <div class="page-head">
      <h1>Kalkulator Keuangan</h1>
      <p>Simulasi dan kalkulator interaktif untuk perencanaan keuangan keluarga</p>
    </div>

    <!-- 1. Simulasi 50/30/20 -->
    <div class="card" style="margin-bottom: 24px;">
      <h2>Simulasi Aturan 50 / 30 / 20</h2>
      <p class="hint" style="margin-bottom: 16px;">
        Aturan 50/30/20 membagi pemasukan bersih menjadi 50% Kebutuhan Pokok, 30% Keinginan, dan 20% Tabungan / Investasi.
      </p>

      <div class="form-grid" style="margin-bottom: 20px;">
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="kalk-503020-income">Pemasukan per bulan (Rp)</label>
            <input type="number" id="kalk-503020-income" value="${currentIncome}" step="500000" min="0">
          </div>
          <div class="form-group">
            <label for="kalk-503020-prov">Coba dengan UMP provinsimu</label>
            <select id="kalk-503020-prov">
              <option value="${currentIncome}">Gaji saya (${formatRupiah(currentIncome)})</option>
              ${UMP_2026.map(p => `<option value="${p.amount}">UMP ${escapeHtml(p.province)} (${formatRupiah(p.amount)})</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="kalk-503020-output"></div>
    </div>

    <!-- 2. Kalkulator Dana Darurat -->
    <div class="card" style="margin-bottom: 24px;">
      <h2>Kalkulator Dana Darurat</h2>
      <p class="hint" style="margin-bottom: 16px;">
        Dana darurat disiapkan untuk mengantisipasi kejadian tak terduga seperti sakit atau kehilangan pekerjaan.
      </p>

      <div class="form-grid" style="margin-bottom: 20px;">
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="kalk-emergency-expense">Pengeluaran pokok per bulan (Rp)</label>
            <input type="number" id="kalk-emergency-expense" value="${spentGrp.Kebutuhan || 11985000}" step="100000" min="0">
          </div>
          <div class="form-group">
            <label for="kalk-emergency-target">Target (bulan)</label>
            <select id="kalk-emergency-target">
              <option value="3">3 Bulan</option>
              <option value="6" selected>6 Bulan</option>
              <option value="12">12 Bulan</option>
            </select>
          </div>
        </div>
      </div>

      <div id="kalk-emergency-output"></div>
    </div>

    <!-- 3. Kalkulator Cicilan -->
    <div class="card" style="margin-bottom: 24px;">
      <h2>Kalkulator Cicilan (KPR / Kendaraan)</h2>
      <p class="hint" style="margin-bottom: 16px;">
        Hitung perkiraan angsuran bulanan pinjaman dan evaluasi rasionya terhadap pemasukan keluarga.
      </p>

      <div class="form-grid" style="margin-bottom: 20px;">
        <div class="grid-2" style="margin-bottom: 12px;">
          <div class="form-group">
            <label for="kalk-loan-price">Harga Properti / Kendaraan (Rp)</label>
            <input type="number" id="kalk-loan-price" value="850000000" step="5000000" min="0">
          </div>
          <div class="form-group">
            <label for="kalk-loan-dp">Uang Muka / DP (Rp)</label>
            <input type="number" id="kalk-loan-dp" value="170000000" step="5000000" min="0">
          </div>
        </div>
        <div class="grid-2" style="margin-bottom: 0;">
          <div class="form-group">
            <label for="kalk-loan-tenure">Tenor (Tahun)</label>
            <input type="number" id="kalk-loan-tenure" value="20" min="1" max="30">
          </div>
          <div class="form-group">
            <label for="kalk-loan-rate">Bunga (% per Tahun)</label>
            <input type="number" id="kalk-loan-rate" value="7.5" step="0.1" min="0" max="30">
          </div>
        </div>
      </div>

      <div id="kalk-loan-output"></div>
    </div>

    <!-- 4. Acuan UMP 2026 -->
    <div class="card">
      <h2>Acuan UMP 2026</h2>
      <p class="hint" style="margin-bottom: 16px;">
        Daftar Upah Minimum Provinsi (UMP) 2026 di beberapa wilayah sebagai pembanding acuan pendapatan.
      </p>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Provinsi</th>
              <th style="text-align: right;">UMP 2026</th>
              <th style="text-align: right;">Kenaikan</th>
            </tr>
          </thead>
          <tbody>
            ${UMP_2026.map(p => `
              <tr>
                <td><strong>${escapeHtml(p.province)}</strong></td>
                <td style="text-align: right;">${formatRupiah(p.amount)}</td>
                <td style="text-align: right;"><span class="badge badge-ok">+${formatPersen(p.increasePct)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <p class="hint" style="margin-top: 12px; font-size: 0.825rem; color: var(--muted-color);">
        Sumber: ${escapeHtml(UMP_SOURCE)}
      </p>
    </div>
  `;

  // Calculator 1 update logic
  const incomeInput = root.querySelector("#kalk-503020-income");
  const provSelect = root.querySelector("#kalk-503020-prov");
  const output503020 = root.querySelector("#kalk-503020-output");

  function update503020() {
    const inc = parseFloat(incomeInput.value) || 0;
    const idealKeb = inc * 0.5;
    const idealKei = inc * 0.3;
    const idealTab = inc * 0.2;

    const actual = spentByGroup(state);

    const rows = [
      { label: "Kebutuhan (50%)", ideal: idealKeb, actual: actual.Kebutuhan || 0, isExpense: true },
      { label: "Keinginan (30%)", ideal: idealKei, actual: actual.Keinginan || 0, isExpense: true },
      { label: "Tabungan (20%)", ideal: idealTab, actual: actual.Tabungan || 0, isExpense: false }
    ];

    output503020.innerHTML = `
      <div class="stat-grid" style="margin-bottom: 20px;">
        <div class="stat-card">
          <div class="stat-label">Kebutuhan (50%)</div>
          <div class="stat-value">${formatRupiah(idealKeb)}</div>
          <div class="stat-sub">Pos anggaran pokok</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Keinginan (30%)</div>
          <div class="stat-value">${formatRupiah(idealKei)}</div>
          <div class="stat-sub">Gaya hidup & hiburan</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tabungan (20%)</div>
          <div class="stat-value">${formatRupiah(idealTab)}</div>
          <div class="stat-sub">Masa depan & dana darurat</div>
        </div>
      </div>

      <h3 style="font-size: 1rem; margin-bottom: 12px; color: var(--primary-dark);">
        Bandingkan dengan realisasi ${MONTH_LABEL}
      </h3>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kelompok</th>
              <th style="text-align: right;">Ideal (50/30/20)</th>
              <th style="text-align: right;">Realisasi</th>
              <th style="text-align: right;">Selisih</th>
              <th style="text-align: center;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => {
              const diff = r.ideal - r.actual;
              let badgeHtml = "";
              if (r.isExpense) {
                const ratio = r.ideal > 0 ? (r.actual / r.ideal) : (r.actual > 0 ? 2 : 0);
                if (ratio > 1.05) {
                  badgeHtml = `<span class="badge badge-over">Melebihi</span>`;
                } else if (ratio >= 0.9) {
                  badgeHtml = `<span class="badge badge-warn">Hampir habis</span>`;
                } else {
                  badgeHtml = `<span class="badge badge-ok">Aman</span>`;
                }
              } else {
                const ratio = r.ideal > 0 ? (r.actual / r.ideal) : 1;
                if (ratio >= 1.0) {
                  badgeHtml = `<span class="badge badge-ok">Aman</span>`;
                } else if (ratio >= 0.8) {
                  badgeHtml = `<span class="badge badge-warn">Hampir habis</span>`;
                } else {
                  badgeHtml = `<span class="badge badge-over">Melebihi</span>`;
                }
              }

              const diffText = diff >= 0 ? `+${formatRupiah(diff)}` : formatRupiah(diff);

              return `
                <tr>
                  <td><strong>${escapeHtml(r.label)}</strong></td>
                  <td style="text-align: right;">${formatRupiah(r.ideal)}</td>
                  <td style="text-align: right;">${formatRupiah(r.actual)}</td>
                  <td style="text-align: right; color: ${diff < 0 ? 'var(--danger)' : 'var(--primary)'}; font-weight: 500;">${diffText}</td>
                  <td style="text-align: center;">${badgeHtml}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  provSelect.addEventListener("change", () => {
    incomeInput.value = provSelect.value;
    update503020();
  });

  incomeInput.addEventListener("input", () => {
    update503020();
  });

  update503020();

  // Calculator 2 update logic
  const expInput = root.querySelector("#kalk-emergency-expense");
  const targetSelect = root.querySelector("#kalk-emergency-target");
  const outputEmergency = root.querySelector("#kalk-emergency-output");

  function updateEmergency() {
    const exp = parseFloat(expInput.value) || 0;
    const months = parseInt(targetSelect.value, 10) || 6;
    const targetAmt = exp * months;

    const goals = state.goals || [];
    const ddGoal = goals.find(g => g.name === "Dana Darurat") || { saved: 18500000, monthly: 1500000 };
    const saved = Number(ddGoal.saved) || 0;
    const monthly = Number(ddGoal.monthly) || 0;

    const deficit = Math.max(0, targetAmt - saved);
    let estMonthsText = "";
    if (deficit <= 0) {
      estMonthsText = "Sudah tercapai!";
    } else if (monthly > 0) {
      const m = Math.ceil(deficit / monthly);
      estMonthsText = `Perkiraan tercapai dalam <strong>${m} bulan</strong> (dengan alokasi ${formatRupiah(monthly)}/bulan)`;
    } else {
      estMonthsText = "Belum ada alokasi bulanan";
    }

    outputEmergency.innerHTML = `
      <div class="stat-grid" style="margin-bottom: 16px;">
        <div class="stat-card">
          <div class="stat-label">Target Dana Darurat</div>
          <div class="stat-value">${formatRupiah(targetAmt)}</div>
          <div class="stat-sub">${months} bulan x ${formatRupiah(exp)}</div>
        </div>
        <div class="stat-card income">
          <div class="stat-label">Sudah Terkumpul</div>
          <div class="stat-value">${formatRupiah(saved)}</div>
          <div class="stat-sub">Dari target tabungan Dana Darurat</div>
        </div>
        <div class="stat-card ${deficit > 0 ? 'expense' : 'balance'}">
          <div class="stat-label">Kekurangan</div>
          <div class="stat-value">${formatRupiah(deficit)}</div>
          <div class="stat-sub">${deficit > 0 ? 'Perlu ditambahkan' : 'Target telah terpenuhi'}</div>
        </div>
      </div>

      <div class="insight">
        <span class="insight-icon">🎯</span>
        <div>${estMonthsText}</div>
      </div>
    `;
  }

  expInput.addEventListener("input", updateEmergency);
  targetSelect.addEventListener("change", updateEmergency);
  updateEmergency();

  // Calculator 3 update logic
  const priceInput = root.querySelector("#kalk-loan-price");
  const dpInput = root.querySelector("#kalk-loan-dp");
  const tenureInput = root.querySelector("#kalk-loan-tenure");
  const rateInput = root.querySelector("#kalk-loan-rate");
  const outputLoan = root.querySelector("#kalk-loan-output");

  function updateLoan() {
    const price = parseFloat(priceInput.value) || 0;
    const dp = parseFloat(dpInput.value) || 0;
    const tenureYears = parseFloat(tenureInput.value) || 0;
    const annualRate = parseFloat(rateInput.value) || 0;

    const principal = Math.max(0, price - dp);
    const n = tenureYears * 12;
    const r = (annualRate / 100) / 12;

    let installment = 0;
    if (principal > 0 && n > 0) {
      if (r === 0) {
        installment = principal / n;
      } else {
        installment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      }
    }

    const totalPaid = installment * n;
    const totalInterest = Math.max(0, totalPaid - principal);
    const totalInc = totalIncome(state) || 1;
    const ratio = installment / totalInc;
    const ratioPct = ratio * 100;

    const isHigh = ratio > 0.3;
    const badgeClass = isHigh ? "badge-over" : "badge-ok";
    const badgeText = isHigh ? "Berat — cicilan di atas 30% pemasukan" : "Masih wajar";

    outputLoan.innerHTML = `
      <div class="stat-grid" style="margin-bottom: 16px;">
        <div class="stat-card">
          <div class="stat-label">Pokok Pinjaman</div>
          <div class="stat-value">${formatRupiah(principal)}</div>
          <div class="stat-sub">Harga dikurangi DP</div>
        </div>
        <div class="stat-card expense">
          <div class="stat-label">Cicilan per Bulan</div>
          <div class="stat-value">${formatRupiah(installment)}</div>
          <div class="stat-sub">${tenureYears} tahun (${n} bulan)</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Bunga</div>
          <div class="stat-value">${formatRupiah(totalInterest)}</div>
          <div class="stat-sub">Total bayar: ${formatRupiah(totalPaid)}</div>
        </div>
      </div>

      <div class="insight" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <strong>Rasio Cicilan terhadap Pemasukan:</strong> ${formatPersen(ratioPct)} dari total pemasukan (${formatRupiah(totalInc)})
        </div>
        <div>
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>
      </div>
    `;
  }

  priceInput.addEventListener("input", updateLoan);
  dpInput.addEventListener("input", updateLoan);
  tenureInput.addEventListener("input", updateLoan);
  rateInput.addEventListener("input", updateLoan);
  updateLoan();
}

export function renderTagihan(root, state, handlers) {
  const summary = billsSummary(state);
  const bills = [...(state.bills || [])].sort((a, b) => a.dueDay - b.dueDay);

  root.innerHTML = `
    <div class="page-head">
      <h1>Pengingat Tagihan</h1>
      <p>Daftar tagihan rutin bulanan keluarga — ${MONTH_LABEL}</p>
    </div>

    <div class="stat-grid" style="margin-bottom: 20px;">
      <div class="stat-card">
        <div class="stat-label">Total Tagihan</div>
        <div class="stat-value">${formatRupiah(summary.total)}</div>
        <div class="stat-sub">${bills.length} tagihan bulan ini</div>
      </div>
      <div class="stat-card income">
        <div class="stat-label">Sudah Dibayar</div>
        <div class="stat-value">${formatRupiah(summary.paid)}</div>
        <div class="stat-sub">${bills.filter(b => b.paid).length} tagihan lunas</div>
      </div>
      <div class="stat-card expense">
        <div class="stat-label">Belum Dibayar</div>
        <div class="stat-value">${formatRupiah(summary.unpaid)}</div>
        <div class="stat-sub">${bills.filter(b => !b.paid).length} tagihan tersisa</div>
      </div>
      <div class="stat-card balance">
        <div class="stat-label">Jatuh Tempo Segera</div>
        <div class="stat-value">${summary.dueSoon}</div>
        <div class="stat-sub">Tagihan akhir bulan (tgl 28+)</div>
      </div>
    </div>

    <div class="insight" style="margin-bottom: 24px;">
      <span class="insight-icon">💡</span>
      <div>
        Tagihan yang belum dibayar <strong>${formatRupiah(summary.unpaid)}</strong> — pastikan dibayar sebelum tanggal jatuh tempo.
      </div>
    </div>

    <div class="card">
      <h2>Daftar Tagihan</h2>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Tagihan & Kategori</th>
              <th>Jatuh Tempo</th>
              <th style="text-align: right;">Jumlah</th>
              <th style="text-align: center;">Status</th>
              <th style="text-align: right;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${bills.map(b => {
              let badgeHtml = "";
              if (b.paid) {
                badgeHtml = `<span class="badge badge-ok">Lunas</span>`;
              } else if (b.dueDay >= 28) {
                const daysLeft = 30 - b.dueDay;
                const daysText = daysLeft <= 0 ? "hari ini" : `${daysLeft} hari lagi`;
                badgeHtml = `<span class="badge badge-warn">Jatuh tempo ${daysText}</span>`;
              } else {
                badgeHtml = `<span class="badge badge-over">Belum dibayar</span>`;
              }

              return `
                <tr>
                  <td>
                    <strong>${escapeHtml(b.name)}</strong>
                    <div style="font-size: 0.8rem; color: var(--muted-color); margin-top: 2px;">${escapeHtml(b.category)}</div>
                  </td>
                  <td>Jatuh tempo tgl ${b.dueDay} ${MONTH_LABEL}</td>
                  <td style="text-align: right; font-weight: 600;">${formatRupiah(b.amount)}</td>
                  <td style="text-align: center;">${badgeHtml}</td>
                  <td style="text-align: right;">
                    <button type="button" class="btn ${b.paid ? 'btn-ghost' : 'btn-primary'} btn-small btn-toggle-bill" data-id="${b.id}">
                      ${b.paid ? 'Batalkan' : 'Tandai lunas'}
                    </button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  root.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-toggle-bill");
    if (btn) {
      const id = btn.getAttribute("data-id");
      if (id && handlers && handlers.onToggleBill) {
        handlers.onToggleBill(id);
      }
    }
  });
}
