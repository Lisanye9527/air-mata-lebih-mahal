// Apakah semua air sama?
// Jawaban satu baris untuk kompetisi make.fun.
//
// Gagasan jawabannya sederhana: secara fisik semua air sama-sama
// basah, tetapi secara makna tidak. Air mata lahir dari perasaan
// seseorang, sedangkan air galon hanyalah air isi ulang yang
// dihargai per galon. Karena itu keduanya tidak pernah setara.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Satu baris final yang dinilai juri. Jangan tambah baris kedua:
// gerbang hanya menerima teks 1 sampai 140 karakter.
const ANSWER =
  "Sama-sama basah, tapi air mata tetap lebih mahal daripada air galon.";

function writeEntry(): void {
  // Pastikan folder keluaran tersedia sebelum menulis berkas.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Tulis jawaban apa adanya, ditutup satu newline di akhir baris.
  writeFileSync(OUTPUT_PATH, `${ANSWER}\n`, { encoding: "utf8" });
}

writeEntry();
