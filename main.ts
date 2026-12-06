import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const STORY =
  "Di desa kecil di tepi sawah, Nara, anak perempuan berusia delapan tahun, menemukan layang-layang merah tua ayahnya yang sudah tiada di loteng. Layang-layang itu robek dan warnanya pudar, tetapi Nara memperbaikinya dengan kertas warna dan benang ibunya. Sore itu, di bawah langit jingga, ia berlari di pematang sawah dan menerbangkannya. Angin membawanya tinggi, dan Nara tersenyum sambil berbisik, \"Ayah, lihat, aku bisa terbang.\" Layang-layang itu menari di antara awan, seolah ayahnya tersenyum dari langit. Dari beranda, ibunya menatap sambil menahan air mata, lalu tersenyum. Sejak hari itu, setiap sore Nara menerbangkan layang-layang, membawa pesan rindu untuk ayahnya.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry must not be empty");
  if (text.length > 1000)
    throw new Error(`entry is ${text.length} characters, over the 1000 limit`);
  if (text.trim() !== text) throw new Error("entry has leading or trailing whitespace");
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(STORY);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, STORY + "\n", "utf8");
