/*
 * Il luogo da cercare sui siti dei partner (Booking, GetYourGuide…) a partire dal nome di una
 * tappa o dal titolo di un giorno. I nomi delle tappe sono scritti per chi legge («Arrivo a Kyoto»,
 * «Tulum and the Dos Ojos cenotes», «Valladolid e Chichén Itzá»): cercati così danno pochi o zero
 * risultati (audit del 29/12/2026). Qui si tiene solo il primo luogo, senza il prefisso di
 * arrivo/rientro e senza quello che viene dopo virgola, due punti, parentesi, trattino o «e/and/y».
 * Modulo senza dipendenze: lo usano anche i componenti client.
 */

/** Prefisso delle tappe e dei giorni di arrivo o rientro, nelle tre lingue (come PREFISSO_TAPPA e giorni-ancore). */
const PREFISSO = /^(?:Rientro|Ritorno|Arrivo|Return|Back|Arrival|Arriving|Returning|Regreso|Vuelta|Llegada)\s+(?:a|ad|in|to|at|en)\s+/i

/** Separatori dopo i quali il nome non è più il luogo. */
const TAGLIO = /\s*[,:;(—–/·]\s*|\s+-\s+|\s+(?:and|e|ed|y|&)\s+/i

/** «Arrivo a Kyoto» → «Kyoto»; «Tulum and the Dos Ojos cenotes» → «Tulum». */
export function luogoPerPartner(nome: string): string {
  const pulito = nome.replace(PREFISSO, '').trim()
  return pulito.split(TAGLIO)[0]?.trim() || pulito
}
