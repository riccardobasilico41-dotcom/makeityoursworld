import localFont from 'next/font/local'

// Stile «Taccuino»: Young Serif per i titoli, Atkinson Hyperlegible Next per testo e interfaccia.
// Font ospitati sul sito (src/app/fonts), file di Google Fonts divisi come lì: «latin» (accenti
// italiani e spagnoli, ñ, ¿¡, € e virgolette) e «latin-ext» (ł, ő, ș, ğ… dei nomi di luogo),
// ognuno con il suo unicode-range, così il secondo si scarica solo se la pagina ne ha bisogno.
// In un modulo a parte perché li usano sia il layout delle lingue sia la 404 globale (global-not-found.tsx).
// next/font vuole valori scritti per esteso (niente costanti): gli intervalli sono ripetuti qui sotto.

// Young Serif ha un solo peso (400): niente grassetti finti, vedi `font-synthesis` in globals.css.
const youngSerif = localFont({
  src: './fonts/YoungSerif-400-latin.woff2',
  variable: '--font-young-serif',
  weight: '400',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})
// Le parti latin-ext non hanno fallback proprio: nella pila stanno prima del file latin
// (vedi --font-display in globals.css) e coprono solo i caratteri che quello non ha.
const youngSerifExt = localFont({
  src: './fonts/YoungSerif-400-latin-ext.woff2',
  variable: '--font-young-serif-ext',
  weight: '400',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
})

const atkinson = localFont({
  src: [
    { path: './fonts/AtkinsonHyperlegibleNext-normal-200-800-latin.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/AtkinsonHyperlegibleNext-italic-200-800-latin.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-atkinson',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})
const atkinsonExt = localFont({
  src: [
    { path: './fonts/AtkinsonHyperlegibleNext-normal-200-800-latin-ext.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/AtkinsonHyperlegibleNext-italic-200-800-latin-ext.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-atkinson-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
})

// Macchina da scrivere solo per il marchio, come il titolo del video «Runaway».
// Su Mac e iPhone si usa American Typewriter (lo stesso del video), altrove Courier Prime.
const courierPrime = localFont({
  src: './fonts/CourierPrime-700-latin.woff2',
  variable: '--font-courier-prime',
  weight: '700',
  display: 'swap',
})

/** Classi di <html>: variabili dei font più le classi di base. */
export const classiHtml = [youngSerif, youngSerifExt, atkinson, atkinsonExt, courierPrime]
  .map((f) => f.variable)
  .concat('h-full antialiased')
  .join(' ')
