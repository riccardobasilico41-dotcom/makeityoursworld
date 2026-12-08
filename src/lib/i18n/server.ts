import { lang } from 'next/root-params'
import { headers } from 'next/headers'
import { isLingua, LINGUA_PREDEFINITA, LINGUE_PUBBLICATE, type Lingua } from './config'
import { HEADER_LINGUA, HEADER_LINGUA_INCERTA, linguaDaAcceptLanguage } from './lingua-header'

/**
 * Lingua della pagina in corso, da qualunque Server Component (anche annidato) senza
 * passarla come prop. Non funziona nei Route Handler e nei componenti client: lì si usa
 * `params.lang` o `useLingua()`.
 *
 * Fuori da app/[lang] (la 404 globale, global-not-found.tsx) il parametro non c'è: lì la lingua
 * arriva dall'header del proxy. Nelle pagine di app/[lang] `headers()` non si chiama mai, quindi
 * restano statiche.
 */
export async function linguaCorrente(): Promise<Lingua> {
  const l = await lang()
  if (isLingua(l)) return l
  // niente try/catch: `headers()` segnala a Next che la 404 globale va renderizzata a ogni richiesta
  const tutti = await headers()
  const h = tutti.get(HEADER_LINGUA)
  // /xyz: indirizzo senza lingua, l'inglese è solo dedotto. Meglio la lingua del browser.
  if (tutti.get(HEADER_LINGUA_INCERTA)) {
    const browser = linguaDaAcceptLanguage(tutti.get('accept-language'), LINGUE_PUBBLICATE)
    if (browser) return browser
  }
  return isLingua(h) ? h : LINGUA_PREDEFINITA
}
