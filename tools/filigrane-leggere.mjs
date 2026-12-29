#!/usr/bin/env node
/*
 * Versioni leggere delle filigrane (public/images/filigrane → public/images/filigrane-leggere).
 * Le filigrane sono decorative, all'opacità del 24-30%: una leggera sfocatura e una WebP a bassa
 * qualità non si notano, e il peso scende da 200-500 KB a ≤ 80 KB (desktop) e ≤ 25 KB (telefono).
 * Gli originali restano dove sono. Uso: node tools/filigrane-leggere.mjs
 */
import { readdir, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SORGENTE = 'public/images/filigrane'
const DESTINAZIONE = 'public/images/filigrane-leggere'
const VARIANTI = [
  { suffisso: '720', larghezza: 720, massimo: 80_000 },
  { suffisso: '360', larghezza: 360, massimo: 25_000 },
]

async function codifica(file, larghezza, qualita) {
  return sharp(file)
    .resize({ width: larghezza, withoutEnlargement: true })
    .blur(0.8)
    .webp({ quality: qualita, alphaQuality: 30, effort: 6, smartSubsample: true })
    .toBuffer()
}

await mkdir(DESTINAZIONE, { recursive: true })
const file = (await readdir(SORGENTE)).filter((f) => f.endsWith('.webp'))
let totalePrima = 0
let totaleDopo = 0
for (const nome of file) {
  const sorgente = path.join(SORGENTE, nome)
  totalePrima += (await sharp(sorgente).toBuffer()).length
  for (const v of VARIANTI) {
    let larghezza = v.larghezza
    let qualita = 34
    let buf = await codifica(sorgente, larghezza, qualita)
    while (buf.length > v.massimo) {
      if (qualita > 16) qualita -= 4
      else larghezza = Math.round(larghezza * 0.85)
      buf = await codifica(sorgente, larghezza, qualita)
    }
    if (v.suffisso === '720') totaleDopo += buf.length
    await writeFile(path.join(DESTINAZIONE, nome.replace(/\.webp$/, `-${v.suffisso}.webp`)), buf)
  }
}
console.log(`${file.length} filigrane: ${Math.round(totalePrima / 1024)} KB → ${Math.round(totaleDopo / 1024)} KB (variante 720)`)
