// NusaStat — pembuat grafik SVG tanpa dependensi.
// Semua grafik digambar sebagai SVG sebaris dari data di data.js: tidak ada
// pustaka luar, tidak ada permintaan jaringan, dan ukurannya kecil sehingga
// first load tetap ringan.

const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs = {}, text = "") {
  const a = Object.entries(attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  return `<${tag}${a ? " " + a : ""}>${text}</${tag}>`;
}

function niceNum(x) {
  return String(x).replace(".", ",");
}

// Grafik garis dengan area, titik, dan label nilai.
export function lineChart({ labels, values, unit = "", color = "#0f4c3a", height = 260, format = (v) => niceNum(v) }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const x = (i) => padL + (i * (W - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (H - padT - padB);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${y(lo).toFixed(1)} ${pts} ${x(values.length - 1).toFixed(1)},${y(lo).toFixed(1)}`;
  let grid = "";
  for (let g = 0; g <= 4; g++) {
    const gv = lo + ((hi - lo) * g) / 4;
    const gy = y(gv);
    grid += el("line", { x1: padL, y1: gy.toFixed(1), x2: W - padR, y2: gy.toFixed(1), stroke: "#e7e2d6", "stroke-width": 1 });
    grid += el("text", { x: padL - 8, y: (gy + 4).toFixed(1), "text-anchor": "end", "font-size": 11, fill: "#6b756e" }, format(Math.round(gv * 100) / 100));
  }
  const dots = values
    .map((v, i) => el("circle", { cx: x(i).toFixed(1), cy: y(v).toFixed(1), r: 4, fill: "#fff", stroke: color, "stroke-width": 2.5 }))
    .join("");
  const valueLabels = values
    .map((v, i) => el("text", { x: x(i).toFixed(1), y: (y(v) - 10).toFixed(1), "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#1c2420" }, format(v)))
    .join("");
  const xLabels = labels
    .map((l, i) => el("text", { x: x(i).toFixed(1), y: H - 8, "text-anchor": "middle", "font-size": 11, fill: "#6b756e" }, l))
    .join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis ${unit}" class="chart">${grid}<polygon points="${area}" fill="${color}" fill-opacity="0.08"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${valueLabels}${xLabels}</svg>`;
}

// Grafik batang vertikal.
export function barChart({ labels, values, color = "#0f4c3a", height = 260, format = (v) => niceNum(v) }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padR = 14;
  const padT = 24;
  const padB = 30;
  const max = Math.max(...values) * 1.12;
  const slot = (W - padL - padR) / values.length;
  const bw = Math.min(64, slot * 0.62);
  const y = (v) => padT + (1 - v / max) * (H - padT - padB);
  let out = "";
  for (let g = 0; g <= 4; g++) {
    const gy = padT + ((1 - g / 4) * (H - padT - padB));
    out += el("line", { x1: padL, y1: gy.toFixed(1), x2: W - padR, y2: gy.toFixed(1), stroke: "#e7e2d6", "stroke-width": 1 });
  }
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    out += el("rect", { x: (cx - bw / 2).toFixed(1), y: y(v).toFixed(1), width: bw.toFixed(1), height: (H - padB - y(v)).toFixed(1), rx: 4, fill: color });
    out += el("text", { x: cx.toFixed(1), y: (y(v) - 8).toFixed(1), "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#1c2420" }, format(v));
    out += el("text", { x: cx.toFixed(1), y: H - 8, "text-anchor": "middle", "font-size": 11, fill: "#6b756e" }, labels[i]);
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang" class="chart">${out}</svg>`;
}

// Grafik batang horizontal (untuk daftar provinsi).
export function hbarChart({ rows, valueKey = "pop", labelKey = "name", color = "#0f4c3a", format = (v) => niceNum(v) }) {
  const W = 640;
  const rowH = 34;
  const H = rows.length * rowH + 12;
  const labelW = 150;
  const max = Math.max(...rows.map((r) => r[valueKey]));
  let out = "";
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((W - labelW - 64) * r[valueKey]) / max;
    out += el("text", { x: 0, y: y + 15, "font-size": 12.5, fill: "#1c2420" }, r[labelKey]);
    out += el("rect", { x: labelW, y: y, width: Math.max(2, bw).toFixed(1), height: 20, rx: 4, fill: color });
    out += el("text", { x: (labelW + Math.max(2, bw) + 8).toFixed(1), y: y + 15, "font-size": 12, "font-weight": 700, fill: "#1c2420" }, format(r[valueKey]));
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang horizontal" class="chart">${out}</svg>`;
}

// Donat sederhana untuk pangsa (mis. persebaran pulau).
export function donutChart({ rows, valueKey = "share", labelKey = "name", colors = ["#0f4c3a", "#c98a1b", "#7a9a8d"] }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const circ = 2 * Math.PI * r;
  const total = rows.reduce((s, row) => s + row[valueKey], 0);
  let offset = 0;
  let rings = "";
  rows.forEach((row, i) => {
    const frac = row[valueKey] / total;
    const len = Math.max(0, frac * circ - 2);
    rings += el("circle", {
      cx, cy, r, fill: "none", stroke: colors[i % colors.length], "stroke-width": 26,
      "stroke-dasharray": `${len.toFixed(1)} ${(circ - len).toFixed(1)}`,
      "stroke-dashoffset": (-offset).toFixed(1),
      transform: `rotate(-90 ${cx} ${cy})`,
    });
    offset += frac * circ;
  });
  const legend = rows
    .map((row, i) => `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${row[labelKey]} — <strong>${niceNum(row[valueKey])}%</strong></li>`)
    .join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donat pangsa" class="donut">${rings}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2420">${niceNum(total)}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="#6b756e">total</text></svg><ul class="legend">${legend}</ul></div>`;
}
