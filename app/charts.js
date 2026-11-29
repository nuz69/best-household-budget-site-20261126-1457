// charts.js - Canvas charting utilities for KasRumah

export const CATEGORY_COLORS = {
  "Belanja Harian": "#14532d",
  "Transport": "#2f855a",
  "Tagihan Rumah": "#d97706",
  "Pendidikan": "#2563eb",
  "Kesehatan": "#0891b2",
  "Cicilan & Utang": "#0f766e",
  "Pajak & Asuransi": "#a16207",
  "Perawatan Rumah": "#4d7c0f",
  "Makan & Jajan": "#b45309",
  "Hiburan": "#7c3aed",
  "Belanja Pakaian": "#db2777",
  "Langganan": "#65a30d",
  "Arisan & Sosial": "#be185d",
  "Olahraga": "#0284c7"
};

export function fitCanvas(canvas) {
  if (!canvas) return null;
  const dpr = window.devicePixelRatio || 1;
  const cssWidth = canvas.clientWidth || 240;
  const cssHeight = canvas.clientHeight || 240;
  
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  
  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(dpr, dpr);
  
  return { ctx, w: cssWidth, h: cssHeight };
}

export function shortMillions(n) {
  if (typeof n !== "number" || isNaN(n)) n = 0;
  const inMillions = n / 1000000;
  // Format with comma decimal, e.g., 12.5 -> "12,5 jt", 0.95 -> "0,95 jt"
  let formatted = inMillions.toFixed(2);
  if (formatted.endsWith("0")) {
    formatted = formatted.substring(0, formatted.length - 1);
  }
  if (formatted.endsWith(".0")) {
    formatted = formatted.substring(0, formatted.length - 2);
  }
  formatted = formatted.replace(".", ",");
  return `${formatted} jt`;
}

export function drawDonut(canvas, segments) {
  if (!canvas) return;
  const res = fitCanvas(canvas);
  if (!res) return;
  const { ctx, w, h } = res;
  
  ctx.clearRect(0, 0, w, h);
  
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.min(cx, cy) - 12;
  const innerRadius = radius * 0.62;
  
  const total = segments.reduce((acc, s) => acc + (Number(s.value) || 0), 0);
  
  if (total <= 0 || segments.length === 0) {
    // Draw grey placeholder ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.arc(cx, cy, innerRadius, 2 * Math.PI, 0, true);
    ctx.fillStyle = "#e7e0d2";
    ctx.fill();
    
    ctx.fillStyle = "#6b7280";
    ctx.font = "500 13px -apple-system, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Belum ada data", cx, cy);
    return;
  }
  
  let startAngle = -Math.PI / 2;
  
  for (const seg of segments) {
    const val = Number(seg.value) || 0;
    if (val <= 0) continue;
    const sliceAngle = (val / total) * (2 * Math.PI);
    const endAngle = startAngle + sliceAngle;
    
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.arc(cx, cy, innerRadius, endAngle, startAngle, true);
    ctx.closePath();
    
    ctx.fillStyle = seg.color || "#14532d";
    ctx.fill();
    
    // subtle separator line
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    
    startAngle = endAngle;
  }
  
  // Center text
  let fontSize = 15;
  ctx.font = `700 ${fontSize}px -apple-system, Segoe UI, sans-serif`;
  const shortText = `Rp ${shortMillions(total)}`;
  let metrics = ctx.measureText(shortText);
  const maxAllowedWidth = innerRadius * 1.8;
  while (metrics.width > maxAllowedWidth && fontSize > 9) {
    fontSize--;
    ctx.font = `700 ${fontSize}px -apple-system, Segoe UI, sans-serif`;
    metrics = ctx.measureText(shortText);
  }
  ctx.fillStyle = "#1f2937";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(shortText, cx, cy);
}

export function drawBars(canvas, months) {
  if (!canvas) return;
  const res = fitCanvas(canvas);
  if (!res) return;
  const { ctx, w, h } = res;
  
  ctx.clearRect(0, 0, w, h);
  
  if (!months || months.length === 0) return;
  
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 25;
  const paddingBottom = 30;
  
  const chartW = w - paddingLeft - paddingRight;
  const chartH = h - paddingTop - paddingBottom;
  
  // Find max value across income and expense
  let maxVal = 10000000;
  for (const m of months) {
    const inc = Number(m.income) || 0;
    const exp = Number(m.expense) || 0;
    if (inc > maxVal) maxVal = inc;
    if (exp > maxVal) maxVal = exp;
  }
  // Round up maxVal nicely (e.g. to next 5 million)
  maxVal = Math.ceil(maxVal / 5000000) * 5000000;
  if (maxVal === 0) maxVal = 15000000;
  
  // Draw 4 gridlines
  ctx.strokeStyle = "#e7e0d2";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#6b7280";
  ctx.font = "10px -apple-system, Segoe UI, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = paddingTop + chartH - (chartH * (i / 4));
    
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(w - paddingRight, y);
    ctx.stroke();
    
    const labelStr = shortMillions(val);
    ctx.fillText(labelStr, paddingLeft - 6, y);
  }
  
  const groupWidth = chartW / months.length;
  const barWidth = Math.max(6, Math.floor((groupWidth - 12) / 2));
  
  months.forEach((m, idx) => {
    const groupX = paddingLeft + idx * groupWidth + (groupWidth - (barWidth * 2 + 4)) / 2;
    const inc = Number(m.income) || 0;
    const exp = Number(m.expense) || 0;
    
    const incH = (inc / maxVal) * chartH;
    const expH = (exp / maxVal) * chartH;
    
    const incY = paddingTop + chartH - incH;
    const expY = paddingTop + chartH - expH;
    
    // Income bar (green)
    ctx.fillStyle = "#14532d";
    ctx.fillRect(groupX, incY, barWidth, incH);
    
    // Expense bar (red)
    ctx.fillStyle = "#b3261e";
    ctx.fillRect(groupX + barWidth + 4, expY, barWidth, expH);
    
    // Month label underneath
    ctx.fillStyle = "#1f2937";
    ctx.font = "500 11px -apple-system, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    
    const labelX = paddingLeft + idx * groupWidth + groupWidth / 2;
    ctx.fillText(m.shortLabel || m.label || "", labelX, paddingTop + chartH + 8);
  });
}
