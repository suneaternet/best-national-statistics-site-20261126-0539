// NusaStat — program hand-in (Node 22, standard library only).
//
// Situsnya tinggal di app/ sebagai berkas statis: dibuka di peramban tanpa
// langkah build dan tanpa permintaan jaringan. Program ini menyerahkan situs
// itu: menyalin app/ dari samping berkas ini ke direktori output, lalu
// menulis /output/dossier.json — ringkasan yang dibaca juri (tangkapan
// layar, berkas first load beserta ukurannya, dan sumber situs) — memakai
// pustaka make.fun yang divendor di vendor/makefun-frontend.ts. Pustaka itu
// dibiarkan apa adanya: scorer mengharuskan dossier.json sama persis byte
// demi byte dengan yang ditulis salinannya sendiri.
//
// Tangkapan layar disimpan sebagai teks base64 satu baris
// (screenshots/*.jpg.b64), bukan JPG biner, supaya entry bisa di-push ke
// GitHub — push-files menolak konten biner. Saat program ini jalan, tiap
// berkas .b64 di-decode kembali menjadi screenshots/*.jpg di direktori
// output, jadi isi output dan dossier.json sama persis dengan sebelum
// restruktur ini.
//
// Menjalankan di luar grader (MAKEFUN_OUTPUT_DIR menggantikan /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
const shotsDir = join(here, "screenshots");
if (existsSync(shotsDir)) {
  for (const name of readdirSync(shotsDir).sort()) {
    if (!name.endsWith(".jpg.b64")) continue;
    const target = name.slice(0, -".b64".length);
    writeFileSync(
      join(out, "screenshots", target),
      Buffer.from(readFileSync(join(shotsDir, name), "utf8").trim(), "base64"),
    );
  }
}

// Batas mengikuti gate scorer: paling banyak 4 tangkapan layar @ 256 KiB,
// app/ paling banyak 993 berkas/direktori dan 16 MiB; dossier paling
// banyak 160 KiB teks sumber.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
