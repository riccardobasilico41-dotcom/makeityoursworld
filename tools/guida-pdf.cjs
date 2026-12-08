/*
 * Genera il PDF A5 di una guida dalla pagina di stampa locale (/guide/<slug>/stampa).
 *
 *   node tools/guida-pdf.cjs <slug> "<Nome per il file>" [porta] [lingua]
 *
 * lingua: it (predefinita), en o es. Per en/es la pagina di stampa usa la traduzione in
 * src/content/i18n/<lingua>/guide/<slug>.ts: se manca, lo script si ferma invece di stampare
 * un PDF italiano col nome inglese. Procedura delle traduzioni: docs/guide-tradotte.md.
 *
 * Serve il dev server acceso (la pagina di stampa esiste solo in locale). Due passate,
 * copertina al vivo e interno con i margini (vedi stile.ts), poi l'unione (pdfunite o pdf-lib). Il PDF finisce in
 * «/Volumes/SanDisk 1TB/Make It Yours - Guide PDF/» (o sulla Scrivania se il disco non c'è). Usa playwright-core e il Chrome
 * di Remotion se c'è; altrimenti quelli di ~/.local/pdf-tools (o della cartella in PDF_TOOLS):
 *   cd ~/.local/pdf-tools && npm i playwright-core pdf-lib && node node_modules/playwright-core/cli.js install chromium-headless-shell
 */
const path = require('node:path')
const os = require('node:os')
const fs = require('node:fs')
const { execFileSync } = require('node:child_process')

// Strumenti: prima il Chrome di Remotion (se c'è), altrimenti la cartella PDF_TOOLS
// (default ~/.local/pdf-tools, con playwright-core e pdf-lib) e il Chrome headless di Playwright.
const REMOTION = path.join(os.homedir(), 'Desktop/CLAUDE/remotion-video/node_modules')
const CHROME_REMOTION = path.join(REMOTION, '.remotion/chrome-headless-shell/mac-x64/chrome-headless-shell-mac-x64/chrome-headless-shell')
const STRUMENTI = path.join(process.env.PDF_TOOLS || path.join(os.homedir(), '.local/pdf-tools'), 'node_modules')
const conRemotion = fs.existsSync(CHROME_REMOTION)
const { chromium } = require(path.join(conRemotion ? REMOTION : STRUMENTI, 'playwright-core'))
const CHROME = conRemotion ? CHROME_REMOTION : undefined // undefined: il Chrome installato da Playwright

/** Unisce i PDF: pdfunite se c'è, altrimenti pdf-lib (cartella PDF_TOOLS). */
async function unisci(parti, out) {
  try {
    execFileSync('pdfunite', [...parti, out], { stdio: 'ignore' })
    return
  } catch {}
  const { PDFDocument } = require(path.join(STRUMENTI, 'pdf-lib'))
  const finale = await PDFDocument.create()
  for (const p of parti) {
    const doc = await PDFDocument.load(fs.readFileSync(p))
    const pagine = await finale.copyPages(doc, doc.getPageIndices())
    pagine.forEach((pg) => finale.addPage(pg))
  }
  fs.writeFileSync(out, await finale.save())
}

const [slug, nome, porta = '3000', lingua = 'it'] = process.argv.slice(2)
if (!slug || !nome || !['it', 'en', 'es'].includes(lingua)) {
  console.error('Uso: node tools/guida-pdf.cjs <slug> "<Nome>" [porta] [it|en|es]')
  process.exit(1)
}
const radice = path.join(__dirname, '..')
if (lingua !== 'it' && !fs.existsSync(path.join(radice, 'src', 'content', 'i18n', lingua, 'guide', `${slug}.ts`))) {
  console.error(`Manca la traduzione: src/content/i18n/${lingua}/guide/${slug}.ts (vedi docs/guide-tradotte.md)`)
  process.exit(1)
}
// Indirizzo della pagina di stampa: l'inglese non ha prefisso (/en/… fa un 308 verso /…)
const PREFISSO = { it: '/it', en: '', es: '/es' }
// Dove finisce il PDF del sito e quale registro lo elenca (src/lib/guide-pdf.ts)
const PUBBLICA = lingua === 'it' ? path.join(radice, 'public', 'guide-pdf') : path.join(radice, 'public', 'guide-pdf', lingua)
const REGISTRO = path.join(radice, 'src', 'content', lingua === 'it' ? 'guide-pdf.json' : `guide-pdf-${lingua}.json`)

;(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `guida-${slug}-${lingua}-`))
  const browser = await chromium.launch({ executablePath: CHROME })
  const page = await browser.newPage()
  // niente apertura a filigrane (montata nel layout): resta nascosta e non finisce nel PDF
  await page.addInitScript(() => { try { sessionStorage.setItem('intro-vista', '1') } catch {} })
  const parti = []
  for (const parte of ['copertina', 'interno']) {
    const risposta = await page.goto(`http://localhost:${porta}${PREFISSO[lingua]}/guide/${slug}/stampa?parte=${parte}`, { waitUntil: 'load', timeout: 2400000 })
    if (!risposta || !risposta.ok()) throw new Error(`Pagina di stampa: HTTP ${risposta ? risposta.status() : '?'} (${page.url()})`)
    // la pagina dichiara la lingua in cui è scritta la guida: deve essere quella chiesta
    const linguaGuida = await page.getAttribute('.guida', 'lang')
    if (linguaGuida !== lingua) throw new Error(`La pagina di stampa è in «${linguaGuida}», non in «${lingua}»: la traduzione è registrata in src/content/i18n/${lingua}/guide/index.ts?`)
    await page.evaluate(async () => {
      await document.fonts.ready
      // solo le immagini della guida: le miniature lazy dell'apertura nascosta non si caricano mai e bloccherebbero l'attesa
      const daAspettare = [...document.images].filter((i) => !i.closest('#intro-filigrane'))
      await Promise.all(daAspettare.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r }))))
    })
    const file = path.join(tmp, `${parte}.pdf`)
    await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, timeout: 2400000 })
    parti.push(file)
  }
  await browser.close()
  // tutte le guide in una cartella sola sul disco esterno (se non è collegato, sulla Scrivania)
  const cartella = fs.existsSync('/Volumes/SanDisk 1TB') ? '/Volumes/SanDisk 1TB/Make It Yours - Guide PDF' : path.join(os.homedir(), 'Desktop', 'Make It Yours - Guide PDF')
  fs.mkdirSync(cartella, { recursive: true })
  const suffisso = { it: '(guida)', en: '(guide, EN)', es: '(guía, ES)' }[lingua]
  const out = path.join(cartella, `Make It Yours - ${nome} ${suffisso}.pdf`)
  await unisci(parti, out)
  // copia per il sito (pulsante «Scarica la guida»): public/guide-pdf/<slug>.pdf, public/guide-pdf/<lingua>/<slug>.pdf
  fs.mkdirSync(PUBBLICA, { recursive: true })
  fs.copyFileSync(out, path.join(PUBBLICA, `${slug}.pdf`))
  // registro letto dal pulsante (slug → byte): guide-pdf.json per l'italiano, guide-pdf-<lingua>.json per en/es
  const guide = fs.existsSync(REGISTRO) ? JSON.parse(fs.readFileSync(REGISTRO, 'utf8')) : {}
  guide[slug] = fs.statSync(path.join(PUBBLICA, `${slug}.pdf`)).size
  fs.writeFileSync(REGISTRO, JSON.stringify(Object.fromEntries(Object.entries(guide).sort()), null, 2) + '\n')
  fs.rmSync(tmp, { recursive: true, force: true })
  console.log(out)
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
