// cerita-pendek-a — make.fun "Cerita Pendek Terbaik untuk Animasi AI"
// Writes one short story (608 characters, within the 1–1000 limit)
// to <output>/entry.txt. Node 22+ stdlib only, no deps, no network,
// no file reads outside this repo. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Kakek Tio menyulam bukan kain, melainkan sarang laba-laba raksasa di beranda kaca yang tergantung di atas ngarai kabut. " +
  "Jarumnya berpendar biru. Ia menarik benang perak dari udara untuk menjahit kenangan yang mulai meleleh di kepala cucunya yang menua di kota seberang. " +
  "Hari ini ia merajut ulang suara burung kepodang yang mati tiga puluh tahun lalu. " +
  "Tiba-tiba jarumnya patah. Benang perak berbalik melilit jari-jarinya, merambat cepat ke pundak, lalu membungkus seluruh tubuhnya dalam kepompong berkilau. " +
  "Sebelum tertutup rapat, Tio tersenyum: kepompong itu meluncur turun ke ngarai, terbang pulang sendiri.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// This story is 608 characters (verified), comfortably inside the limit.
// Fail loudly instead of writing an invalid entry.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`story is ${STORY.length} characters, outside the 1-1000 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
