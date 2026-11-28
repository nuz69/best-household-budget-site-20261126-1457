// data.js - Seed data and state management for KasRumah

export const CATEGORIES = [
  { name: "Belanja Harian", group: "Kebutuhan" },
  { name: "Transport", group: "Kebutuhan" },
  { name: "Tagihan Rumah", group: "Kebutuhan" },
  { name: "Pendidikan", group: "Kebutuhan" },
  { name: "Kesehatan", group: "Kebutuhan" },
  { name: "Makan & Jajan", group: "Keinginan" },
  { name: "Hiburan", group: "Keinginan" },
  { name: "Belanja Pakaian", group: "Keinginan" },
  { name: "Langganan", group: "Keinginan" }
];

export const INCOME_CATEGORIES = ["Gaji", "Freelance", "Usaha", "Lainnya"];

export const GROUP_TARGETS = {
  Kebutuhan: 50,
  Keinginan: 30,
  Tabungan: 20
};

export const MONTH_LABEL = "November 2026";

export const SEED_STATE = {
  transactions: [
    // Income (Total 12.500.000)
    { id: "t-in-1", type: "income", category: "Gaji", amount: 10000000, date: "2026-11-01", note: "Gaji bulanan" },
    { id: "t-in-2", type: "income", category: "Freelance", amount: 2500000, date: "2026-11-15", note: "Proyek desain lepas" },

    // Expense - Belanja Harian (Total 2.340.000)
    { id: "t-e-01", type: "expense", category: "Belanja Harian", amount: 450000, date: "2026-11-03", note: "Belanja pasar mingguan" },
    { id: "t-e-02", type: "expense", category: "Belanja Harian", amount: 380000, date: "2026-11-07", note: "Supermarket, kebutuhan dapur" },
    { id: "t-e-03", type: "expense", category: "Belanja Harian", amount: 520000, date: "2026-11-12", note: "Belanja pasar mingguan" },
    { id: "t-e-04", type: "expense", category: "Belanja Harian", amount: 410000, date: "2026-11-18", note: "Supermarket, kebutuhan dapur" },
    { id: "t-e-05", type: "expense", category: "Belanja Harian", amount: 580000, date: "2026-11-25", note: "Belanja pasar mingguan" },

    // Expense - Transport (Total 790.000)
    { id: "t-e-06", type: "expense", category: "Transport", amount: 150000, date: "2026-11-02", note: "BBM motor" },
    { id: "t-e-07", type: "expense", category: "Transport", amount: 300000, date: "2026-11-09", note: "BBM mobil" },
    { id: "t-e-08", type: "expense", category: "Transport", amount: 190000, date: "2026-11-16", note: "Tol dan parkir" },
    { id: "t-e-09", type: "expense", category: "Transport", amount: 150000, date: "2026-11-23", note: "Ojek online" },

    // Expense - Tagihan Rumah (Total 1.285.000)
    { id: "t-e-10", type: "expense", category: "Tagihan Rumah", amount: 420000, date: "2026-11-05", note: "Listrik PLN" },
    { id: "t-e-11", type: "expense", category: "Tagihan Rumah", amount: 180000, date: "2026-11-06", note: "Air PDAM" },
    { id: "t-e-12", type: "expense", category: "Tagihan Rumah", amount: 350000, date: "2026-11-08", note: "Internet rumah" },
    { id: "t-e-13", type: "expense", category: "Tagihan Rumah", amount: 150000, date: "2026-11-10", note: "Iuran RT dan keamanan" },
    { id: "t-e-14", type: "expense", category: "Tagihan Rumah", amount: 185000, date: "2026-11-14", note: "Gas LPG" },

    // Expense - Pendidikan (Total 950.000)
    { id: "t-e-15", type: "expense", category: "Pendidikan", amount: 750000, date: "2026-11-04", note: "SPP anak" },
    { id: "t-e-16", type: "expense", category: "Pendidikan", amount: 200000, date: "2026-11-20", note: "Buku dan alat tulis" },

    // Expense - Kesehatan (Total 320.000)
    { id: "t-e-17", type: "expense", category: "Kesehatan", amount: 120000, date: "2026-11-11", note: "Vitamin dan obat" },
    { id: "t-e-18", type: "expense", category: "Kesehatan", amount: 200000, date: "2026-11-22", note: "Periksa gigi" },

    // Expense - Makan & Jajan (Total 1.420.000)
    { id: "t-e-19", type: "expense", category: "Makan & Jajan", amount: 420000, date: "2026-11-07", note: "Makan keluarga di luar" },
    { id: "t-e-20", type: "expense", category: "Makan & Jajan", amount: 350000, date: "2026-11-15", note: "Jajan dan kopi" },
    { id: "t-e-21", type: "expense", category: "Makan & Jajan", amount: 650000, date: "2026-11-21", note: "Makan keluarga di luar" },

    // Expense - Hiburan (Total 760.000)
    { id: "t-e-22", type: "expense", category: "Hiburan", amount: 150000, date: "2026-11-06", note: "Langganan streaming film" },
    { id: "t-e-23", type: "expense", category: "Hiburan", amount: 210000, date: "2026-11-13", note: "Nonton bioskop" },
    { id: "t-e-24", type: "expense", category: "Hiburan", amount: 400000, date: "2026-11-19", note: "Beli game anak" },

    // Expense - Belanja Pakaian (Total 640.000)
    { id: "t-e-25", type: "expense", category: "Belanja Pakaian", amount: 380000, date: "2026-11-17", note: "Baju sekolah anak" },
    { id: "t-e-26", type: "expense", category: "Belanja Pakaian", amount: 260000, date: "2026-11-26", note: "Sepatu olahraga" },

    // Expense - Langganan (Total 690.000)
    { id: "t-e-27", type: "expense", category: "Langganan", amount: 60000, date: "2026-11-02", note: "Langganan musik" },
    { id: "t-e-28", type: "expense", category: "Langganan", amount: 250000, date: "2026-11-09", note: "Gym bulanan" },
    { id: "t-e-29", type: "expense", category: "Langganan", amount: 130000, date: "2026-11-12", note: "Cloud storage" },
    { id: "t-e-30", type: "expense", category: "Langganan", amount: 250000, date: "2026-11-24", note: "Langganan majalah digital" }
  ],
  budgets: [
    { category: "Belanja Harian", group: "Kebutuhan", limit: 2600000 },
    { category: "Transport", group: "Kebutuhan", limit: 850000 },
    { category: "Tagihan Rumah", group: "Kebutuhan", limit: 1300000 },
    { category: "Pendidikan", group: "Kebutuhan", limit: 1000000 },
    { category: "Kesehatan", group: "Kebutuhan", limit: 500000 },
    { category: "Makan & Jajan", group: "Keinginan", limit: 1500000 },
    { category: "Hiburan", group: "Keinginan", limit: 800000 },
    { category: "Belanja Pakaian", group: "Keinginan", limit: 700000 },
    { category: "Langganan", group: "Keinginan", limit: 750000 }
  ],
  goals: [
    { id: "g-1", name: "Dana Darurat", target: 30000000, saved: 18500000, monthly: 1500000, note: "6 bulan pengeluaran pokok" },
    { id: "g-2", name: "Liburan Keluarga", target: 5000000, saved: 2750000, monthly: 600000, note: "Liburan akhir tahun" },
    { id: "g-3", name: "DP Motor Baru", target: 12000000, saved: 4200000, monthly: 400000, note: "Ganti motor lama" }
  ],
  history: [
    { month: "2026-06", label: "Jun 2026", income: 12000000, expense: 9800000 },
    { month: "2026-07", label: "Jul 2026", income: 12500000, expense: 10100000 },
    { month: "2026-08", label: "Agu 2026", income: 12500000, expense: 9450000 },
    { month: "2026-09", label: "Sep 2026", income: 13000000, expense: 10600000 },
    { month: "2026-10", label: "Okt 2026", income: 12500000, expense: 9870000 }
  ]
};

const STORAGE_KEY = "kasrumah-v1";

export function defaultState() {
  if (typeof structuredClone === "function") {
    return structuredClone(SEED_STATE);
  }
  return JSON.parse(JSON.stringify(SEED_STATE));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    // Basic validation
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets)) {
      return defaultState();
    }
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
  const budgets = state && state.budgets ? state.budgets : CATEGORIES.map(c => ({ category: c.name, group: c.group }));
  
  // Create category -> group lookup
  const groupMap = {};
  for (const b of budgets) {
    groupMap[b.category] = b.group;
  }
  // Also check CATEGORIES
  for (const c of CATEGORIES) {
    if (!groupMap[c.name]) groupMap[c.name] = c.group;
  }

  const spentCat = spentByCategory(txs);
  const result = { Kebutuhan: 0, Keinginan: 0, Tabungan: 0 };

  for (const [cat, amount] of Object.entries(spentCat)) {
    const grp = groupMap[cat] || "Keinginan";
    if (result[grp] !== undefined) {
      result[grp] += amount;
    } else {
      result[grp] = amount;
    }
  }

  // Add savings goals monthly contributions to Tabungan group
  const goals = state && state.goals ? state.goals : [];
  let savingsTotal = 0;
  for (const g of goals) {
    savingsTotal += (Number(g.monthly) || 0);
  }
  result["Tabungan"] = (result["Tabungan"] || 0) + savingsTotal;

  return result;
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
