// format.js - Formatting utilities for KasRumah (Bahasa Indonesia, IDR currency)

export function formatRupiah(n) {
  if (typeof n !== "number" || isNaN(n)) n = 0;
  const isNegative = n < 0;
  const absVal = Math.abs(Math.round(n));
  const str = absVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return isNegative ? `-Rp ${str}` : `Rp ${str}`;
}

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
];

export function shortMonthName(monthStr) {
  // Accepts "2026-11" or ISO date "2026-11-03" or month number
  if (!monthStr) return "";
  if (monthStr.length >= 7 && monthStr.includes("-")) {
    const parts = monthStr.split("-");
    const mIndex = parseInt(parts[1], 10) - 1;
    const year = parts[0];
    if (mIndex >= 0 && mIndex < 12) {
      return `${SHORT_MONTHS[mIndex]} ${year}`;
    }
  }
  return monthStr;
}

export function formatTanggal(isoDate) {
  if (!isoDate) return "";
  // Expected format "YYYY-MM-DD"
  const parts = isoDate.split("-");
  if (parts.length === 3) {
    const year = parts[0];
    const monthIdx = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    if (monthIdx >= 0 && monthIdx < 12 && !isNaN(day)) {
      return `${day} ${SHORT_MONTHS[monthIdx]} ${year}`;
    }
  }
  return isoDate;
}

export function formatPersen(x) {
  if (typeof x !== "number" || isNaN(x)) x = 0;
  return x.toFixed(1).replace(".", ",") + "%";
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
