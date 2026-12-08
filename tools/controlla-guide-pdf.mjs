/*
 * Controlla che i registri delle guide PDF (letti dal pulsante «Scarica la guida», src/lib/guide-pdf.ts)
 * e i file siano allineati, lingua per lingua:
 *   src/content/guide-pdf.json     ↔ public/guide-pdf/<slug>.pdf      (italiano)
 *   src/content/guide-pdf-en.json  ↔ public/guide-pdf/en/<slug>.pdf
 *   src/content/guide-pdf-es.json  ↔ public/guide-pdf/es/<slug>.pdf
 * Ogni voce ha il suo file con la dimensione giusta, ogni file ha la sua voce, nessun PDF vuoto
 * o quasi (< 100 kB = probabile demo).
 *
 *   node tools/controlla-guide-pdf.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const radice = path.join(import.meta.dirname, '..')
const errori = []
let totale = 0

for (const [lingua, registro, sotto] of [
  ['it', 'guide-pdf.json', ''],
  ['en', 'guide-pdf-en.json', 'en'],
  ['es', 'guide-pdf-es.json', 'es'],
]) {
  const percorsoRegistro = path.join(radice, 'src', 'content', registro)
  const elenco = fs.existsSync(percorsoRegistro) ? JSON.parse(fs.readFileSync(percorsoRegistro, 'utf8')) : {}
  const cartella = path.join(radice, 'public', 'guide-pdf', sotto)
  const file = fs.existsSync(cartella) ? fs.readdirSync(cartella).filter((f) => f.endsWith('.pdf')) : []
  for (const [slug, byte] of Object.entries(elenco)) {
    const p = path.join(cartella, `${slug}.pdf`)
    if (!fs.existsSync(p)) { errori.push(`${lingua} ${slug}: nel registro ma il file non c'è`); continue }
    const reale = fs.statSync(p).size
    if (reale !== byte) errori.push(`${lingua} ${slug}: registro ${byte} byte, file ${reale} byte`)
    if (reale < 100_000) errori.push(`${lingua} ${slug}: solo ${reale} byte, vuoto o dimostrativo?`)
  }
  for (const f of file) if (!(f.replace(/\.pdf$/, '') in elenco)) errori.push(`${lingua} ${f}: file senza voce nel registro (il pulsante non lo offre)`)
  totale += Object.keys(elenco).length
}

if (errori.length) {
  console.error(errori.join('\n'))
  process.exit(1)
}
console.log(`OK: ${totale} PDF, registri e file allineati`)
