/**
 * Valori di `sizes` per le foto delle schede (next/image), secondo il contenitore in cui stanno.
 * Li passa chi mette la scheda nella pagina: la scheda da sola non sa quanto sarà larga.
 * Gli scarti laterali seguono il Container (px-6 / sm:px-8, max-w-6xl = 72rem).
 */
export const SIZES = {
  /** BinarioCard: 82% dello schermo sul telefono, 22rem da sm in su. */
  binario: '(min-width: 640px) 22rem, 82vw',
  /** griglia 1 → 2 (sm) → 3 (lg) colonne */
  griglia3: '(min-width: 1152px) 22rem, (min-width: 1024px) 31vw, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 3rem)',
  /** griglia 1 → 2 (sm) colonne */
  griglia2: '(min-width: 1152px) 34rem, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 3rem)',
  /** colonna stretta (max-w-md) */
  singola: '(min-width: 640px) 28rem, calc(100vw - 3rem)',
} as const
