// data.js - Seed data and state management for KasRumah

export const CATEGORIES = [
  { name: "Belanja Harian", group: "Kebutuhan" },
  { name: "Transport", group: "Kebutuhan" },
  { name: "Tagihan Rumah", group: "Kebutuhan" },
  { name: "Pendidikan", group: "Kebutuhan" },
  { name: "Kesehatan", group: "Kebutuhan" },
  { name: "Cicilan & Utang", group: "Kebutuhan" },
  { name: "Pajak & Asuransi", group: "Kebutuhan" },
  { name: "Perawatan Rumah", group: "Kebutuhan" },
  { name: "Makan & Jajan", group: "Keinginan" },
  { name: "Hiburan", group: "Keinginan" },
  { name: "Belanja Pakaian", group: "Keinginan" },
  { name: "Langganan", group: "Keinginan" },
  { name: "Arisan & Sosial", group: "Keinginan" },
  { name: "Olahraga", group: "Keinginan" }
];

export const INCOME_CATEGORIES = ["Gaji", "Freelance", "Usaha", "Lainnya"];

export const GROUP_TARGETS = {
  Kebutuhan: 50,
  Keinginan: 30,
  Tabungan: 20
};

export const MONTH_LABEL = "November 2026";

export const BILLS = [
  { id: "b-01", name: "Listrik PLN", amount: 420000, dueDay: 5, paid: true, category: "Tagihan Rumah" },
  { id: "b-02", name: "Air PDAM", amount: 180000, dueDay: 6, paid: true, category: "Tagihan Rumah" },
  { id: "b-03", name: "Internet rumah", amount: 350000, dueDay: 8, paid: true, category: "Tagihan Rumah" },
  { id: "b-04", name: "Iuran RT dan keamanan", amount: 150000, dueDay: 10, paid: true, category: "Tagihan Rumah" },
  { id: "b-05", name: "Gas LPG", amount: 185000, dueDay: 14, paid: true, category: "Tagihan Rumah" },
  { id: "b-06", name: "BPJS Kesehatan keluarga", amount: 450000, dueDay: 10, paid: true, category: "Pajak & Asuransi" },
  { id: "b-07", name: "Cicilan motor", amount: 950000, dueDay: 5, paid: true, category: "Cicilan & Utang" },
  { id: "b-08", name: "Langganan streaming film", amount: 150000, dueDay: 6, paid: true, category: "Hiburan" },
  { id: "b-09", name: "Cicilan HP", amount: 650000, dueDay: 30, paid: false, category: "Cicilan & Utang" },
  { id: "b-10", name: "Gym bulanan", amount: 250000, dueDay: 30, paid: false, category: "Langganan" },
  { id: "b-11", name: "Iuran sampah", amount: 95000, dueDay: 30, paid: false, category: "Tagihan Rumah" }
];

export const UMP_2026 = [
  { province: "DKI Jakarta", amount: 5729876, increasePct: 6.17 },
  { province: "Banten", amount: 3100881, increasePct: 6.74 },
  { province: "Jawa Timur", amount: 2446880, increasePct: 6.11 },
  { province: "DI Yogyakarta", amount: 2417495, increasePct: 6.78 },
  { province: "Jawa Tengah", amount: 2327386, increasePct: 7.28 },
  { province: "Jawa Barat", amount: 2317601, increasePct: 5.77 }
];

export const UMP_SOURCE = "Kementerian Ketenagakerjaan, PP 49/2025 — berlaku 1 Januari 2026";

export const SEED_STATE = {
  transactions: [
    // Income
    { id: "t-in-1", type: "income", category: "Gaji", amount: 16000000, date: "2026-11-01", note: "Gaji bulanan" },
    { id: "t-in-2", type: "income", category: "Freelance", amount: 2500000, date: "2026-11-15", note: "Proyek desain lepas" },
    { id: "t-in-3", type: "income", category: "Usaha", amount: 2000000, date: "2026-11-10", note: "Jualan online" },
    { id: "t-in-4", type: "income", category: "Lainnya", amount: 1500000, date: "2026-11-20", note: "Bonus akhir proyek" },

    // Expense - V1
    { id: "t-e-01", type: "expense", category: "Belanja Harian", amount: 450000, date: "2026-11-03", note: "Belanja pasar mingguan" },
    { id: "t-e-02", type: "expense", category: "Belanja Harian", amount: 380000, date: "2026-11-07", note: "Supermarket, kebutuhan dapur" },
    { id: "t-e-03", type: "expense", category: "Belanja Harian", amount: 520000, date: "2026-11-12", note: "Belanja pasar mingguan" },
    { id: "t-e-04", type: "expense", category: "Belanja Harian", amount: 410000, date: "2026-11-18", note: "Supermarket, kebutuhan dapur" },
    { id: "t-e-05", type: "expense", category: "Belanja Harian", amount: 580000, date: "2026-11-25", note: "Belanja pasar mingguan" },
    { id: "t-e-06", type: "expense", category: "Transport", amount: 150000, date: "2026-11-02", note: "BBM motor" },
    { id: "t-e-07", type: "expense", category: "Transport", amount: 300000, date: "2026-11-09", note: "BBM mobil" },
    { id: "t-e-08", type: "expense", category: "Transport", amount: 190000, date: "2026-11-16", note: "Tol dan parkir" },
    { id: "t-e-09", type: "expense", category: "Transport", amount: 150000, date: "2026-11-23", note: "Ojek online" },
    { id: "t-e-10", type: "expense", category: "Tagihan Rumah", amount: 420000, date: "2026-11-05", note: "Listrik PLN" },
    { id: "t-e-11", type: "expense", category: "Tagihan Rumah", amount: 180000, date: "2026-11-06", note: "Air PDAM" },
    { id: "t-e-12", type: "expense", category: "Tagihan Rumah", amount: 350000, date: "2026-11-08", note: "Internet rumah" },
    { id: "t-e-13", type: "expense", category: "Tagihan Rumah", amount: 150000, date: "2026-11-10", note: "Iuran RT dan keamanan" },
    { id: "t-e-14", type: "expense", category: "Tagihan Rumah", amount: 185000, date: "2026-11-14", note: "Gas LPG" },
    { id: "t-e-15", type: "expense", category: "Pendidikan", amount: 750000, date: "2026-11-04", note: "SPP anak" },
    { id: "t-e-16", type: "expense", category: "Pendidikan", amount: 200000, date: "2026-11-20", note: "Buku dan alat tulis" },
    { id: "t-e-17", type: "expense", category: "Kesehatan", amount: 120000, date: "2026-11-11", note: "Vitamin dan obat" },
    { id: "t-e-18", type: "expense", category: "Kesehatan", amount: 200000, date: "2026-11-22", note: "Periksa gigi" },
    { id: "t-e-19", type: "expense", category: "Makan & Jajan", amount: 420000, date: "2026-11-07", note: "Makan keluarga di luar" },
    { id: "t-e-20", type: "expense", category: "Makan & Jajan", amount: 350000, date: "2026-11-15", note: "Jajan dan kopi" },
    { id: "t-e-21", type: "expense", category: "Makan & Jajan", amount: 650000, date: "2026-11-21", note: "Makan keluarga di luar" },
    { id: "t-e-22", type: "expense", category: "Hiburan", amount: 150000, date: "2026-11-06", note: "Langganan streaming film" },
    { id: "t-e-23", type: "expense", category: "Hiburan", amount: 210000, date: "2026-11-13", note: "Nonton bioskop" },
    { id: "t-e-24", type: "expense", category: "Hiburan", amount: 400000, date: "2026-11-19", note: "Beli game anak" },
    { id: "t-e-25", type: "expense", category: "Belanja Pakaian", amount: 380000, date: "2026-11-17", note: "Baju sekolah anak" },
    { id: "t-e-26", type: "expense", category: "Belanja Pakaian", amount: 260000, date: "2026-11-26", note: "Sepatu olahraga" },
    { id: "t-e-27", type: "expense", category: "Langganan", amount: 60000, date: "2026-11-02", note: "Langganan musik" },
    { id: "t-e-28", type: "expense", category: "Langganan", amount: 250000, date: "2026-11-09", note: "Gym bulanan" },
    { id: "t-e-29", type: "expense", category: "Langganan", amount: 130000, date: "2026-11-12", note: "Cloud storage" },
    { id: "t-e-30", type: "expense", category: "Langganan", amount: 250000, date: "2026-11-24", note: "Langganan majalah digital" },

    // Expense - V2
    { id: "t-e-31", type: "expense", category: "Cicilan & Utang", amount: 950000, date: "2026-11-05", note: "Cicilan motor" },
    { id: "t-e-32", type: "expense", category: "Cicilan & Utang", amount: 650000, date: "2026-11-18", note: "Cicilan HP" },
    { id: "t-e-33", type: "expense", category: "Pajak & Asuransi", amount: 450000, date: "2026-11-08", note: "BPJS Kesehatan keluarga" },
    { id: "t-e-34", type: "expense", category: "Pajak & Asuransi", amount: 250000, date: "2026-11-15", note: "Asuransi kendaraan" },
    { id: "t-e-35", type: "expense", category: "Perawatan Rumah", amount: 200000, date: "2026-11-12", note: "Servis AC" },
    { id: "t-e-36", type: "expense", category: "Perawatan Rumah", amount: 180000, date: "2026-11-22", note: "Perbaikan keran bocor" },
    { id: "t-e-37", type: "expense", category: "Belanja Harian", amount: 460000, date: "2026-11-28", note: "Belanja pasar mingguan" },
    { id: "t-e-38", type: "expense", category: "Belanja Harian", amount: 320000, date: "2026-11-29", note: "Buah dan sayur" },
    { id: "t-e-39", type: "expense", category: "Transport", amount: 200000, date: "2026-11-27", note: "BBM motor" },
    { id: "t-e-40", type: "expense", category: "Tagihan Rumah", amount: 95000, date: "2026-11-26", note: "Iuran sampah" },
    { id: "t-e-41", type: "expense", category: "Arisan & Sosial", amount: 500000, date: "2026-11-07", note: "Arisan RT" },
    { id: "t-e-42", type: "expense", category: "Arisan & Sosial", amount: 200000, date: "2026-11-14", note: "Sumbangan hajatan" },
    { id: "t-e-43", type: "expense", category: "Arisan & Sosial", amount: 150000, date: "2026-11-21", note: "Kado ulang tahun" },
    { id: "t-e-44", type: "expense", category: "Olahraga", amount: 150000, date: "2026-11-03", note: "Badminton mingguan" },
    { id: "t-e-45", type: "expense", category: "Olahraga", amount: 120000, date: "2026-11-17", note: "Renang anak" },
    { id: "t-e-46", type: "expense", category: "Makan & Jajan", amount: 380000, date: "2026-11-24", note: "Makan keluarga di luar" },
    { id: "t-e-47", type: "expense", category: "Makan & Jajan", amount: 220000, date: "2026-11-28", note: "Jajan dan kopi" },
    { id: "t-e-48", type: "expense", category: "Belanja Harian", amount: 275000, date: "2026-11-30", note: "Stok sembako akhir bulan" },
    { id: "t-e-49", type: "expense", category: "Makan & Jajan", amount: 150000, date: "2026-11-30", note: "Jajan anak sekolah" },
    { id: "t-e-50", type: "expense", category: "Hiburan", amount: 180000, date: "2026-11-25", note: "Langganan streaming musik" },
    { id: "t-e-51", type: "expense", category: "Kesehatan", amount: 250000, date: "2026-11-28", note: "Cek kesehatan tahunan" },
    { id: "t-e-52", type: "expense", category: "Langganan", amount: 89000, date: "2026-11-16", note: "Langganan aplikasi belajar" },
    { id: "t-e-53", type: "expense", category: "Transport", amount: 175000, date: "2026-11-30", note: "BBM mobil" },
    { id: "t-e-54", type: "expense", category: "Makan & Jajan", amount: 320000, date: "2026-11-29", note: "Traktir makan keluarga" },
    { id: "t-e-55", type: "expense", category: "Pendidikan", amount: 250000, date: "2026-11-19", note: "Les bahasa Inggris anak" },
    { id: "t-e-56", type: "expense", category: "Belanja Pakaian", amount: 320000, date: "2026-11-27", note: "Seragam olahraga anak" }
  ],
  budgets: [
    { category: "Belanja Harian", group: "Kebutuhan", limit: 3600000 },
    { category: "Transport", group: "Kebutuhan", limit: 1250000 },
    { category: "Tagihan Rumah", group: "Kebutuhan", limit: 1450000 },
    { category: "Pendidikan", group: "Kebutuhan", limit: 1300000 },
    { category: "Kesehatan", group: "Kebutuhan", limit: 650000 },
    { category: "Cicilan & Utang", group: "Kebutuhan", limit: 1700000 },
    { category: "Pajak & Asuransi", group: "Kebutuhan", limit: 750000 },
    { category: "Perawatan Rumah", group: "Kebutuhan", limit: 450000 },
    { category: "Makan & Jajan", group: "Keinginan", limit: 2600000 },
    { category: "Hiburan", group: "Keinginan", limit: 1000000 },
    { category: "Belanja Pakaian", group: "Keinginan", limit: 1050000 },
    { category: "Langganan", group: "Keinginan", limit: 850000 },
    { category: "Arisan & Sosial", group: "Keinginan", limit: 900000 },
    { category: "Olahraga", group: "Keinginan", limit: 300000 }
  ],
  goals: [
    { id: "g-1", name: "Dana Darurat", target: 30000000, saved: 18500000, monthly: 1500000, note: "6 bulan pengeluaran pokok" },
    { id: "g-2", name: "Liburan Keluarga", target: 5000000, saved: 2750000, monthly: 600000, note: "Liburan akhir tahun" },
    { id: "g-3", name: "DP Motor Baru", target: 12000000, saved: 4200000, monthly: 400000, note: "Ganti motor lama" }
  ],
  history: [
    { month: "2025-12", label: "Des 2025", income: 19500000, expense: 16800000 },
    { month: "2026-01", label: "Jan 2026", income: 20000000, expense: 16200000 },
    { month: "2026-02", label: "Feb 2026", income: 20000000, expense: 15900000 },
    { month: "2026-03", label: "Mar 2026", income: 20500000, expense: 17100000 },
    { month: "2026-04", label: "Apr 2026", income: 21000000, expense: 16500000 },
    { month: "2026-05", label: "Mei 2026", income: 21000000, expense: 17300000 },
    { month: "2026-06", label: "Jun 2026", income: 21500000, expense: 16900000 },
    { month: "2026-07", label: "Jul 2026", income: 21500000, expense: 17000000 },
    { month: "2026-08", label: "Agu 2026", income: 22000000, expense: 16400000 },
    { month: "2026-09", label: "Sep 2026", income: 22000000, expense: 17200000 },
    { month: "2026-10", label: "Okt 2026", income: 22000000, expense: 16800000 }
  ]
};

export const STORAGE_KEY = "kasrumah-v1";

export function defaultState() {
  const state = {
    transactions: [...SEED_STATE.transactions],
    budgets: [...SEED_STATE.budgets],
    goals: [...SEED_STATE.goals],
    history: [...SEED_STATE.history],
    bills: [...BILLS]
  };
  return JSON.parse(JSON.stringify(state));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    
    // Backfill missing keys from SEED_STATE/BILLS
    if (!Array.isArray(parsed.transactions)) parsed.transactions = SEED_STATE.transactions;
    if (!Array.isArray(parsed.budgets)) parsed.budgets = SEED_STATE.budgets;
    if (!Array.isArray(parsed.goals)) parsed.goals = SEED_STATE.goals;
    if (!Array.isArray(parsed.history)) parsed.history = SEED_STATE.history;
    if (!Array.isArray(parsed.bills)) parsed.bills = BILLS;
    
    return parsed;
  } catch (e) {
    console.error("Failed to load state from localStorage:", e);
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state to localStorage:", e);
  }
}

export function totalIncome(stateOrTransactions) {
  const txs = Array.isArray(stateOrTransactions)
    ? stateOrTransactions
    : (stateOrTransactions && stateOrTransactions.transactions ? stateOrTransactions.transactions : []);
  return txs
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
}

export function totalExpense(stateOrTransactions) {
  const txs = Array.isArray(stateOrTransactions)
    ? stateOrTransactions
    : (stateOrTransactions && stateOrTransactions.transactions ? stateOrTransactions.transactions : []);
  return txs
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
}

export function spentByCategory(stateOrTransactions) {
  const txs = Array.isArray(stateOrTransactions)
    ? stateOrTransactions
    : (stateOrTransactions && stateOrTransactions.transactions ? stateOrTransactions.transactions : []);
  const map = {};
  for (const t of txs) {
    if (t.type === "expense" && t.category) {
      map[t.category] = (map[t.category] || 0) + (Number(t.amount) || 0);
    }
  }
  return map;
}

export function spentByGroup(state) {
  const txs = state && state.transactions ? state.transactions : (Array.isArray(state) ? state : []);
  
  // Use CATEGORIES as the master list for groups if budgets mapping is missing
  const groupMap = {};
  CATEGORIES.forEach(c => { groupMap[c.name] = c.group; });
  
  const spentCat = spentByCategory(txs);
  const result = { Kebutuhan: 0, Keinginan: 0, Tabungan: 0 };

  for (const [cat, amount] of Object.entries(spentCat)) {
    const grp = groupMap[cat] || "Keinginan";
    if (result[grp] !== undefined) {
      result[grp] += amount;
    }
  }

  // Add savings goals monthly contributions to Tabungan group
  const goals = state && state.goals ? state.goals : SEED_STATE.goals;
  let savingsTotal = 0;
  for (const g of goals) {
    savingsTotal += (Number(g.monthly) || 0);
  }
  result["Tabungan"] = savingsTotal;

  return result;
}

export function billsSummary(state) {
  const bills = state && state.bills ? state.bills : BILLS;
  const summary = { total: 0, paid: 0, unpaid: 0, dueSoon: 0 };
  
  for (const b of bills) {
    const amt = Number(b.amount) || 0;
    summary.total += amt;
    if (b.paid) {
      summary.paid += amt;
    } else {
      summary.unpaid += amt;
      if (b.dueDay >= 28) {
        summary.dueSoon++;
      }
    }
  }
  return summary;
}

export function remainingBudget(budget, spent) {
  const limit = Number(budget) || 0;
  const used = Number(spent) || 0;
  return limit - used;
}

export function newTransactionId(state) {
  const txs = state && state.transactions ? state.transactions : [];
  let maxNum = 0;
  for (const t of txs) {
    if (t.id && t.id.startsWith("t-u-")) {
      const num = parseInt(t.id.replace("t-u-", ""), 10);
      if (!isNaN(num) && num > maxNum) {
        maxNum = num;
      }
    }
  }
  return `t-u-${maxNum + 1}`;
}
