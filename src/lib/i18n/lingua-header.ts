/** Header che il proxy aggiunge a ogni richiesta riscritta: la lingua dell'indirizzo pubblico. */
export const HEADER_LINGUA = 'x-lingua'

/**
 * Il proxy lo aggiunge quando la lingua è solo dedotta: indirizzo senza prefisso (quindi inglese)
 * che non comincia con una sezione inglese del sito (/xyz, /pagina-a-caso). Se l'indirizzo non
 * esiste, la 404 globale sceglie la lingua da Accept-Language invece di rispondere sempre in inglese.
 */
export const HEADER_LINGUA_INCERTA = 'x-lingua-incerta'

/** La lingua preferita del browser fra quelle del sito, da un header Accept-Language («it-IT,it;q=0.9,en;q=0.8»). */
export function linguaDaAcceptLanguage<L extends string>(valore: string | null, lingue: readonly L[]): L | null {
  if (!valore) return null
  const scelte = valore
    .split(',')
    .map((parte, i) => {
      const [tag, ...param] = parte.trim().toLowerCase().split(';')
      const q = param.map((p) => p.trim()).find((p) => p.startsWith('q='))
      return { lingua: tag.split('-')[0], q: q ? Number(q.slice(2)) || 0 : 1, i }
    })
    .filter((s) => s.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i)
  return (scelte.find((s) => (lingue as readonly string[]).includes(s.lingua))?.lingua as L | undefined) ?? null
}
