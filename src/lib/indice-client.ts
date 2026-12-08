'use client'

import { localizza } from './i18n/percorsi'
import type { Lingua } from './i18n/config'
import type { VoceIndice } from './ricerca'

// L'indice della ricerca (/cerca.json, statico) si scarica una volta sola per lingua e solo quando
// serve: alla prima apertura del pannello «Cerca» o quando si apre una lista di salvati condivisa.
// Così non entra nel bundle JavaScript delle pagine.
const promesse: Partial<Record<Lingua, Promise<VoceIndice[]>>> = {}

export function caricaVoci(lingua: Lingua): Promise<VoceIndice[]> {
  promesse[lingua] ??= fetch(localizza('/cerca.json', lingua))
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.json() as Promise<VoceIndice[]>
    })
    .catch((e) => {
      delete promesse[lingua]
      throw e
    })
  return promesse[lingua]!
}
