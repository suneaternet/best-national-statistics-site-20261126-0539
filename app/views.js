// NusaStat — perender halaman.
// Tiap halaman mengembalikan HTML dari data.js dan grafik dari charts.js.
// Kontrol di halaman (tab metrik, cari & urut provinsi) diikat di sini
// setelah HTML dipasang, supaya semuanya benar-benar berfungsi.

import * as D from "./data.js";
import { lineChart, barChart, hbarChart, donutChart } from "./charts.js";

const id = (n, d = 2) => n.toLocaleString("id-ID", { maximumFractionDigits: d });
const idInt = (n) => n.toLocaleString("id-ID");

function kpi(value, label, source) {
  return `<article class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-source">${source}</div></article>`;
}

function sourceNote(text) {
  return `<p class="source-note">Sumber: ${text}</p>`;
}

function pageHead(eyebrow, title, intro) {
  return `<header class="page-head"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

// ---------------------------------------------------------------- Beranda
export function renderHome() {
  return `
  ${pageHead("Portal Statistik Indonesia", "Indonesia dalam angka", "Angka-angka resmi terbaru tentang penduduk, ekonomi, dan kesejahteraan Indonesia — dikumpulkan dari publikasi BPS dan lembaga resmi lain, lengkap dengan sumber dan tahunnya.")}
  <section class="kpi-grid" aria-label="Angka utama">
    ${kpi("281,6 jt", "Penduduk, pertengahan 2024", "BPS, 2024")}
    ${kpi("5,03%", "Pertumbuhan ekonomi 2024", "BPS, rilis 5 Feb 2025")}
    ${kpi("1,57%", "Inflasi 2024", "BPS, rilis 2 Jan 2025")}
    ${kpi("8,57%", "Penduduk miskin, Sep 2024 — terendah sejak 1960", "BPS, 15 Jan 2025")}
  </section>
  <section class="card">
    <h2>Penduduk terus tumbuh, lajunya melambat</h2>
    <p>Dari 270,2 juta jiwa pada Sensus 2020 menjadi 281,6 juta pada 2024 — bertambah 11,4 juta dalam empat tahun. Laju tumbuh 2024 sebesar 1,04%, dan 2025 diperkirakan 284,44 juta jiwa.</p>
    ${lineChart({ labels: D.POPULATION.years.map(String), values: D.POPULATION.values, unit: "juta jiwa", format: (v) => id(v, 1) })}
    ${sourceNote(D.POPULATION.source)}
  </section>
  <section class="card">
    <h2>Ekonomi tumbuh di atas 5% tiga tahun beruntun</h2>
    <p>Setelah 3,70% pada 2021, pertumbuhan ekonomi mencapai 5,31% (2022), 5,05% (2023), 5,03% (2024), dan 5,11% (2025).</p>
    ${barChart({ labels: D.GDP_GROWTH.years.map(String), values: D.GDP_GROWTH.values, format: (v) => id(v, 2) + "%" })}
    ${sourceNote(D.GDP_GROWTH.source)}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Provinsi terpadat</h2>
      <p>Lima provinsi teratas dihuni 158,2 juta jiwa — 56% penduduk Indonesia.</p>
      ${hbarChart({ rows: D.PROVINCES.rows.slice(0, 5), format: (v) => id(v, 2) + " jt" })}
      ${sourceNote(D.PROVINCES.source)}
      <p><a class="btn" href="#/penduduk">Lihat semua provinsi →</a></p>
    </section>
    <section class="card">
      <h2>Di mana penduduk tinggal</h2>
      <p>Lebih dari separuh penduduk Indonesia tinggal di Jawa.</p>
      ${donutChart({ rows: D.ISLANDS.rows })}
      ${sourceNote(D.ISLANDS.source)}
    </section>
  </div>
  <section class="card">
    <h2>Sorotan 2025</h2>
    <ul class="facts">
      <li><strong>284,44 juta jiwa</strong> — penduduk pertengahan 2025 (BPS).</li>
      <li><strong>5,11%</strong> — pertumbuhan ekonomi 2025, naik dari 5,03% (BPS).</li>
      <li><strong>2,92%</strong> — inflasi 2025, naik dari 1,57% (BPS).</li>
      <li><strong>4,85%</strong> — pengangguran terbuka Agustus 2025, turun dari 4,91% (BPS).</li>
      <li><strong>8,47%</strong> — kemiskinan Maret 2025, turun dari 9,03% (BPS).</li>
    </ul>
  </section>
  <section class="card">
    <h2>Jelajahi datanya</h2>
    <nav class="explore">
      <a href="#/penduduk"><strong>Penduduk</strong><span>Pertumbuhan, persebaran pulau, dan 10 provinsi teratas.</span></a>
      <a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB, inflasi, pengangguran, dan upah.</span></a>
      <a href="#/kesejahteraan"><strong>Kesejahteraan</strong><span>Kemiskinan, garis kemiskinan, dan IPM.</span></a>
      <a href="#/metodologi"><strong>Metodologi &amp; Sumber</strong><span>Dari mana tiap angka berasal dan cara membacanya.</span></a>
    </nav>
  </section>`;
}

// ---------------------------------------------------------------- Penduduk
export function renderPenduduk() {
  const tableRows = D.PROVINCES.rows
    .map((r, i) => `<tr><td>${i + 1}</td><td>${r.name}</td><td>${r.capital}</td><td class="num">${id(r.pop, 2)}</td><td class="num">${id(r.share, 2)}%</td><td class="num">${r.density ? idInt(r.density) : "–"}</td></tr>`)
    .join("");
  return `
  ${pageHead("Penduduk", "281,6 juta jiwa di 38 provinsi", "Indonesia adalah negara berpenduduk terbanyak keempat di dunia. Lebih dari separuh penduduknya tinggal di Jawa, yang luasnya hanya sekitar 7% daratan Indonesia.")}
  <section class="card">
    <h2>Pertumbuhan penduduk 2020–2025</h2>
    ${lineChart({ labels: D.POPULATION.years.map(String), values: D.POPULATION.values, unit: "juta jiwa", format: (v) => id(v, 1) })}
    ${sourceNote(D.POPULATION.source + ". 2020 = hasil Sensus Penduduk; 2021–2025 = proyeksi.")}
    <table class="data-table">
      <thead><tr><th>Tahun</th><th class="num">Penduduk (juta)</th><th class="num">Laju tumbuh</th></tr></thead>
      <tbody>
        ${D.POPULATION.years.map((y, i) => `<tr><td>${y}</td><td class="num">${id(D.POPULATION.values[i], 2)}</td><td class="num">${y === 2024 ? "1,04%" : y === 2025 ? "1,01%" : "—"}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Persebaran menurut pulau</h2>
      ${donutChart({ rows: D.ISLANDS.rows })}
      ${sourceNote(D.ISLANDS.source + ". Total 282,48 juta jiwa (Semester I 2024).")}
    </section>
    <section class="card">
      <h2>Kepadatan tertinggi di Jawa</h2>
      <p>DKI Jakarta adalah provinsi terpadat: 16.165 jiwa per km² — dua belas kali lipat Jawa Barat.</p>
      <table class="data-table">
        <thead><tr><th>Provinsi</th><th class="num">Jiwa/km²</th></tr></thead>
        <tbody>
          <tr><td>DKI Jakarta</td><td class="num">16.165</td></tr>
          <tr><td>Jawa Barat</td><td class="num">1.359</td></tr>
          <tr><td>Banten</td><td class="num">1.329</td></tr>
          <tr><td>Jawa Tengah</td><td class="num">1.104</td></tr>
          <tr><td>Jawa Timur</td><td class="num">870</td></tr>
        </tbody>
      </table>
      ${sourceNote("BPS, 2024.")}
    </section>
  </div>
  <section class="card">
    <h2>Sepuluh provinsi terpadat</h2>
    <div class="table-tools">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa" autocomplete="off"></label>
      <label>Urutkan
        <select id="prov-sort">
          <option value="pop">Penduduk terbanyak</option>
          <option value="name">Nama A–Z</option>
          <option value="share">Pangsa terbesar</option>
        </select>
      </label>
    </div>
    <p class="hint" id="prov-count"></p>
    <table class="data-table" id="prov-table">
      <thead><tr><th>#</th><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (juta)</th><th class="num">Pangsa</th><th class="num">Kepadatan (jiwa/km²)</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
    ${sourceNote(D.PROVINCES.source + ". Kepadatan ditampilkan hanya bila terverifikasi; “–” berarti belum ada publikasi yang kami verifikasi.")}
  </section>`;
}

export function bindPenduduk() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const tbody = document.querySelector("#prov-table tbody");
  const count = document.getElementById("prov-count");
  if (!search || !sort || !tbody) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let rows = D.PROVINCES.rows.filter((r) => r.name.toLowerCase().includes(q));
    if (sort.value === "name") rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, "id"));
    else if (sort.value === "share") rows = [...rows].sort((a, b) => b.share - a.share);
    else rows = [...rows].sort((a, b) => b.pop - a.pop);
    tbody.innerHTML = rows
      .map((r, i) => `<tr><td>${i + 1}</td><td>${r.name}</td><td>${r.capital}</td><td class="num">${id(r.pop, 2)}</td><td class="num">${id(r.share, 2)}%</td><td class="num">${r.density ? idInt(r.density) : "–"}</td></tr>`)
      .join("");
    count.textContent = rows.length === D.PROVINCES.rows.length
      ? `Menampilkan ${rows.length} provinsi.`
      : `Menampilkan ${rows.length} dari ${D.PROVINCES.rows.length} provinsi untuk “${search.value.trim()}”.`;
  };
  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
  apply();
}

// ---------------------------------------------------------------- Ekonomi
export function renderEkonomi() {
  const gdpRows = D.GDP_LEVEL.rows
    .map((r) => `<tr><td>${r.year}</td><td class="num">${r.gdp ? "Rp" + id(r.gdp, 1) + " triliun" : "–"}</td><td class="num">Rp${id(r.perCapitaRp, 2)} juta</td><td class="num">${r.perCapitaUsd ? "US$" + idInt(r.perCapitaUsd) : "–"}</td></tr>`)
    .join("");
  return `
  ${pageHead("Ekonomi", "Tumbuh 5,03% di 2024", "Perekonomian Indonesia tumbuh 5,03% pada 2024 dan 5,11% pada 2025. PDB atas dasar harga berlaku mencapai Rp22.139,0 triliun pada 2024.")}
  <section class="kpi-grid" aria-label="Angka utama ekonomi">
    ${kpi("Rp22.139 T", "PDB 2024 (harga berlaku)", "BPS, 2024")}
    ${kpi("Rp78,62 jt", "PDB per kapita 2024", "BPS, 2024")}
    ${kpi("1,57%", "Inflasi 2024", "BPS, 2024")}
    ${kpi("4,91%", "Pengangguran, Agu 2024", "BPS, Sakernas")}
  </section>
  <section class="card">
    <h2 id="metric-title">Pertumbuhan ekonomi (% yoy)</h2>
    <div class="tabs" role="tablist" aria-label="Pilih indikator">
      <button class="tab active" data-metric="gdp" role="tab" aria-selected="true">Pertumbuhan PDB</button>
      <button class="tab" data-metric="inflation" role="tab" aria-selected="false">Inflasi</button>
      <button class="tab" data-metric="unemployment" role="tab" aria-selected="false">Pengangguran</button>
    </div>
    <div id="metric-chart"></div>
    <p class="source-note" id="metric-source"></p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>PDB dan PDB per kapita</h2>
      <table class="data-table">
        <thead><tr><th>Tahun</th><th class="num">PDB</th><th class="num">Per kapita</th><th class="num">Per kapita (US$)</th></tr></thead>
        <tbody>${gdpRows}</tbody>
      </table>
      ${sourceNote(D.GDP_LEVEL.source + ". “–” berarti angka itu tidak kami muat karena belum terverifikasi dari publikasi yang sama.")}
    </section>
    <section class="card">
      <h2>Apa yang menggerakkan 2024</h2>
      <ul class="facts">
        <li><strong>Konsumsi rumah tangga +4,94%</strong> — didukung inflasi terkendali dan mobilitas yang terjaga (BPS).</li>
        <li><strong>Investasi +4,61%</strong> — pembentukan modal tetap bruto sepanjang 2024 (BPS).</li>
        <li><strong>PDB Triwulan IV 2024: Rp5.674,9 triliun</strong> (harga berlaku); triwulan itu tumbuh 5,02% yoy (BPS).</li>
        <li><strong>Upah rata-rata Rp3,26 juta/bulan</strong> (Agustus 2024), dengan angkatan kerja 152,1 juta orang (BPS, Sakernas).</li>
      </ul>
    </section>
  </div>`;
}

const METRICS = {
  gdp: { title: "Pertumbuhan ekonomi (% yoy)", data: D.GDP_GROWTH, color: "#0f4c3a", format: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%" },
  inflation: { title: "Inflasi tahun kalender (%)", data: D.INFLATION, color: "#c98a1b", format: (v) => id(v, 2) + "%" },
  unemployment: { title: "Tingkat Pengangguran Terbuka, Agustus (%)", data: D.UNEMPLOYMENT, color: "#7a4a21", format: (v) => id(v, 2) + "%" },
};

export function bindEkonomi() {
  const chart = document.getElementById("metric-chart");
  const title = document.getElementById("metric-title");
  const source = document.getElementById("metric-source");
  const tabs = [...document.querySelectorAll(".tab[data-metric]")];
  if (!chart || !tabs.length) return;
  const show = (key) => {
    const m = METRICS[key];
    title.textContent = m.title;
    chart.innerHTML = barChart({ labels: m.data.years.map(String), values: m.data.values, color: m.color, format: m.format });
    source.textContent = "Sumber: " + m.data.source;
    tabs.forEach((t) => {
      const on = t.dataset.metric === key;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
  };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.metric)));
  show("gdp");
}

// ---------------------------------------------------------------- Kesejahteraan
export function renderSejahtera() {
  const labels = D.POVERTY.points.map((p) => p.label);
  const values = D.POVERTY.points.map((p) => p.value);
  return `
  ${pageHead("Kesejahteraan", "Kemiskinan di titik terendah", "Pada September 2024, 8,57% penduduk Indonesia hidup di bawah garis kemiskinan — 24,06 juta orang — angka terendah sejak BPS pertama kali mengumumkan angka kemiskinan pada 1960.")}
  <section class="kpi-grid" aria-label="Angka utama kesejahteraan">
    ${kpi("8,57%", "Penduduk miskin, Sep 2024", "BPS, 15 Jan 2025")}
    ${kpi("24,06 jt", "Jumlah penduduk miskin, Sep 2024", "BPS, 2024")}
    ${kpi("Rp595.242", "Garis kemiskinan/kapita/bulan, Sep 2024", "BPS, 2024")}
    ${kpi("75,02", "Indeks Pembangunan Manusia 2024", "BPS, 2024")}
  </section>
  <section class="card">
    <h2>Kemiskinan turun sepuluh survei beruntun</h2>
    <p>Dari 10,19% pada September 2020 menjadi 8,57% pada September 2024, lalu 8,47% pada Maret 2025.</p>
    ${lineChart({ labels, values, unit: "% penduduk", color: "#0f4c3a", format: (v) => id(v, 2) + "%" })}
    ${sourceNote(D.POVERTY.source + ". Survei Sosial Ekonomi Nasional (Susenas), Maret & September.")}
    <div class="two-col">
      <div class="mini-stat"><strong>6,66%</strong><span>Kemiskinan perkotaan, Sep 2024</span></div>
      <div class="mini-stat"><strong>11,34%</strong><span>Kemiskinan perdesaan, Sep 2024</span></div>
    </div>
    <p>Selisih kota–desa 4,68 poin: kemiskinan masih jauh lebih tinggi di perdesaan, meski keduanya turun dari Maret 2024 (kota 7,09%, desa 11,79%).</p>
  </section>
  <section class="card">
    <h2>IPM naik ke 75,02</h2>
    <p>Indeks Pembangunan Manusia naik 0,63 poin dari 74,39 pada 2023. Semua dimensinya membaik.</p>
    ${barChart({ labels: D.HDI.years.map(String), values: D.HDI.values, color: "#0f4c3a", format: (v) => id(v, 2) })}
    ${sourceNote(D.HDI.source)}
    <table class="data-table">
      <thead><tr><th>Dimensi IPM 2024</th><th class="num">Nilai</th></tr></thead>
      <tbody>
        <tr><td>Umur panjang &amp; hidup sehat — angka harapan hidup</td><td class="num">74,15 tahun</td></tr>
        <tr><td>Pengetahuan — harapan lama sekolah</td><td class="num">13,21 tahun</td></tr>
        <tr><td>Pengetahuan — rata-rata lama sekolah</td><td class="num">8,85 tahun</td></tr>
        <tr><td>Standar hidup layak — pengeluaran per kapita disesuaikan</td><td class="num">Rp12,34 juta/tahun</td></tr>
      </tbody>
    </table>
    <p>Provinsi dengan IPM tertinggi 2024 adalah <strong>DKI Jakarta (84,15)</strong>. ${sourceNote(D.HDI.source)}</p>
  </section>`;
}

// ---------------------------------------------------------------- Metodologi
export function renderMetodologi() {
  const rows = D.SOURCES.map((s) => `<tr><td><strong>${s.name}</strong><br>${s.what}</td><td>${s.url}</td><td>${s.accessed}</td></tr>`).join("");
  return `
  ${pageHead("Metodologi & Sumber", "Dari mana angka-angka ini berasal", "NusaStat adalah situs independen yang merangkum publikasi resmi. Setiap angka di situs ini bisa dilacak ke sumbernya — tidak ada angka yang dikarang, dan kekosongan data ditampilkan sebagai kekosongan, bukan diisi perkiraan.")}
  <section class="card">
    <h2>Daftar sumber</h2>
    <table class="data-table">
      <thead><tr><th>Sumber &amp; cakupan</th><th>Situs</th><th>Diakses</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>
  <section class="card">
    <h2>Definisi yang dipakai</h2>
    <dl class="defs">
      <dt>Pertumbuhan ekonomi</dt><dd>Perubahan PDB atas dasar harga konstan 2010 terhadap tahun sebelumnya (yoy), menurut BPS.</dd>
      <dt>Inflasi tahun kalender</dt><dd>Perubahan Indeks Harga Konsumen Desember terhadap Desember tahun sebelumnya, menurut BPS.</dd>
      <dt>Tingkat Pengangguran Terbuka (TPT)</dt><dd>Persentase penganggur terhadap angkatan kerja, Survei Angkatan Kerja Nasional (Sakernas) Agustus, menurut BPS.</dd>
      <dt>Garis kemiskinan</dt><dd>Nilai rupiah per kapita per bulan untuk memenuhi kebutuhan dasar minimum (makanan + bukan makanan), menurut BPS.</dd>
      <dt>IPM</dt><dd>Indeks komposit umur panjang &amp; hidup sehat, pengetahuan, dan standar hidup layak, menurut BPS.</dd>
    </dl>
  </section>
  <section class="card">
    <h2>Unduh datasetnya</h2>
    <p>Seluruh angka yang tampil di situs ini tersedia sebagai CSV — penduduk, PDB, inflasi, pengangguran, kemiskinan, dan IPM — beserta sumbernya. Berkas dibuat langsung di perambanmu dari data yang sama dengan yang ditampilkan; tidak ada unduhan dari server lain.</p>
    <button class="btn" id="download-csv" type="button">Unduh data (CSV)</button>
    <p class="hint">Format: UTF-8, pemisah koma, desimal memakai titik.</p>
  </section>
  <section class="card">
    <h2>Cara mengutip</h2>
    <p>Contoh: “Penduduk Indonesia pertengahan 2024 sebanyak 281,6 juta jiwa (BPS, 2024).” Cantumkan selalu sumber dan tahunnya — situs ini mencantumkannya di bawah setiap grafik dan tabel.</p>
    <p class="hint">Terakhir diperbarui: ${D.META.updated}. ${D.META.note}</p>
  </section>`;
}

export function bindMetodologi() {
  const btn = document.getElementById("download-csv");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const lines = ["indikator,tahun,nilai,satuan,sumber"];
    const push = (ind, year, value, unit, source) => lines.push([ind, year, value, unit, `"${source}"`].join(","));
    D.POPULATION.years.forEach((y, i) => push("penduduk_juta", y, D.POPULATION.values[i], "juta jiwa", D.POPULATION.source));
    D.GDP_GROWTH.years.forEach((y, i) => push("pertumbuhan_pdb_persen", y, D.GDP_GROWTH.values[i], "% yoy", D.GDP_GROWTH.source));
    D.INFLATION.years.forEach((y, i) => push("inflasi_persen", y, D.INFLATION.values[i], "%", D.INFLATION.source));
    D.UNEMPLOYMENT.years.forEach((y, i) => push("pengangguran_persen", y, D.UNEMPLOYMENT.values[i], "%", D.UNEMPLOYMENT.source));
    D.POVERTY.points.forEach((p) => push("kemiskinan_persen", p.label, p.value, "% penduduk", D.POVERTY.source));
    D.HDI.years.forEach((y, i) => push("ipm", y, D.HDI.values[i], "indeks", D.HDI.source));
    D.PROVINCES.rows.forEach((r) => push("penduduk_provinsi_juta", 2024, r.pop, "juta jiwa", D.PROVINCES.source + " — " + r.name));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nusastat-indonesia-2024.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    btn.textContent = "Terunduh ✓";
  });
}
