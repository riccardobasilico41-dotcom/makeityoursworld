#!/usr/bin/env node
// Test senza server della ricerca nel sito (src/lib/ricerca.ts) sull'indice vero delle tre lingue
// (src/lib/ricerca-indice.ts): errori di battitura, sinonimi, più parole, Consigli indicizzati.
// Uso: node tools/test/ricerca.mjs
import { createJiti } from 'jiti'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const radice = fileURLToPath(new URL('../../', import.meta.url))
const jiti = createJiti(import.meta.url, { alias: { '@': radice + 'src' } })
const R = await jiti.import(radice + 'src/lib/ricerca.ts')
const I = await jiti.import(radice + 'src/lib/ricerca-indice.ts')

let ok = 0
const errori = []
function prova(nome, fn) {
  try {
    fn()
    ok++
  } catch (e) {
    errori.push(`${nome}: ${e.message}`)
  }
}

prova('distanza di modifica e soglie', () => {
  assert.equal(R.distanza('tailandia', 'thailandia', 2), 1)
  assert.equal(R.distanza('giapone', 'giappone', 1), 1)
  assert.equal(R.erroriAmmessi('roma'), 0)
  assert.equal(R.erroriAmmessi('kyotoo'), 1)
  assert.equal(R.erroriAmmessi('thailandiaa'), 2)
})

const indici = Object.fromEntries(['it', 'en', 'es'].map((l) => [l, R.preparaIndice(I.vociIndice(l))]))
const cerca = (l, q) => R.cerca(indici[l], q, l)
const href = (mappa, tipo) => (mappa.get(tipo) ?? []).map((v) => v.href)

for (const l of ['it', 'en', 'es']) {
  prova(`${l}: i Consigli sono nell'indice`, () => {
    assert.ok(indici[l].voci.filter((v) => v.tipo === 'consiglio').length >= 70)
  })
  prova(`${l}: «tailandia» trova la Thailandia`, () => {
    assert.ok(href(cerca(l, 'tailandia'), 'paese').includes('/destinazioni/thailandia'))
  })
  prova(`${l}: «visto india» trova l'articolo sui costi e i viaggi in India`, () => {
    const r = cerca(l, 'visto india')
    assert.equal(href(r, 'consiglio')[0], '/consigli/quanto-costa-un-viaggio-in-india')
    assert.ok(href(r, 'viaggio').some((h) => h.includes('india')))
  })
  prova(`${l}: «aurora boreale» trova articolo e viaggi`, () => {
    const r = cerca(l, 'aurora boreale')
    assert.ok(href(r, 'consiglio').includes('/consigli/aurora-boreale-dove-quando'))
    assert.ok(href(r, 'viaggio').length >= 1)
  })
  prova(`${l}: «bernina» trova l'articolo`, () => {
    assert.ok(href(cerca(l, 'bernina'), 'consiglio').includes('/consigli/bernina-express-tirano-st-moritz'))
  })
  prova(`${l}: «zzzqqq» non trova niente`, () => {
    assert.equal(cerca(l, 'zzzqqq').size, 0)
  })
}

prova('it: sinonimi «usa» e «thai»', () => {
  assert.ok(href(cerca('it', 'usa'), 'paese').includes('/destinazioni/new-york'))
  assert.ok(href(cerca('it', 'thai'), 'paese').includes('/destinazioni/thailandia'))
})
prova('it: la ricerca esatta resta in cima («roma»)', () => {
  assert.ok(href(cerca('it', 'roma'), 'destinazione').includes('/destinazioni/italia/roma'))
})
prova('it: «sci» non pesca gli «scippi» nel testo degli articoli', () => {
  assert.ok(!href(cerca('it', 'sci'), 'consiglio').includes('/consigli/dove-dormire-a-roma'))
})

console.log(`Ricerca: ${ok} ok, ${errori.length} errori`)
if (errori.length) {
  console.log(errori.join('\n'))
  process.exit(1)
}
