/* eslint-disable @next/next/no-img-element -- pagina solo per la stampa in PDF: servono <img> semplici, caricati subito */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { guide } from '@/content/guide'
import { guidaPerLingua } from '@/content/guide/lingue'
import type { ContattoGuida, GiornoGuida, Gps, Guida, LuogoGuida } from '@/content/guide/types'
import { copertina as copertinaViaggio } from '@/lib/i18n/contenuti'
import { isLingua, type Lingua } from '@/lib/i18n/config'
import { localizza } from '@/lib/i18n/percorsi'
import { creditiCopertine } from '@/content/viaggi-copertine-crediti'
import { creditiGiornoFoto } from '@/content/viaggi-giorno-foto-crediti'
import { getTripMeta } from '@/lib/geo'
import { qrPath } from '@/lib/qr'
import { siteConfig } from '@/lib/site-config'
import { stileStampa } from './stile'
import { TESTI_STAMPA, type TestiStampa } from './testi'

export const dynamicParams = false

/**
 * Le guide sono un prodotto a pagamento: questa pagina serve solo in locale
 * (dev server) per generare il PDF. In produzione non esiste.
 */
const SOLO_LOCALE = process.env.NODE_ENV === 'production'

export function generateStaticParams() {
  return SOLO_LOCALE ? [] : Object.keys(guide).map((slug) => ({ slug }))
}

/** Guida nella lingua della pagina (/guide/…, /it/guide/…, /es/guide/…) o, se manca la traduzione, in italiano. */
function guidaDellaPagina(slug: string, lang: string) {
  return guidaPerLingua(slug, isLingua(lang) ? lang : 'it')
}

export async function generateMetadata({ params }: PageProps<'/[lang]/guide/[slug]/stampa'>): Promise<Metadata> {
  const { slug, lang } = await params
  const trovata = guidaDellaPagina(slug, lang)
  if (!trovata) return {}
  return {
    title: TESTI_STAMPA[trovata.lingua].titoloPagina(trovata.guida.titolo),
    robots: { index: false, follow: false },
  }
}

const mapsUrl = (gps: Gps) => `https://maps.google.com/?q=${gps[0]},${gps[1]}`
const mapsCorto = (gps: Gps) => `maps.google.com/?q=${gps[0]},${gps[1]}`
const ore = (min: number) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`
}

function Qr({ testo, mm = 17 }: { testo: string; mm?: number }) {
  const { path, size } = qrPath(testo)
  return (
    <svg className="qr" viewBox={`0 0 ${size} ${size}`} style={{ width: `${mm}mm`, height: `${mm}mm` }} shapeRendering="crispEdges" aria-label={testo}>
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#161412" />
    </svg>
  )
}

function Fonti({ ids, indice }: { ids: string[]; indice: Map<string, number> }) {
  const n = ids.map((id) => indice.get(id)).filter((x): x is number => x !== undefined)
  if (!n.length) return null
  return <sup className="fonti">[{n.join(', ')}]</sup>
}

function Contatto({ c, indice, t }: { c: ContattoGuida; indice: Map<string, number>; t: TestiStampa }) {
  return (
    <div className="contatto">
      <div className="contatto-testo">
        <p className="contatto-nome">
          {c.nome} <span className={`stato stato-${c.stato}`}>{t.stato[c.stato]}</span>
          <Fonti ids={c.fonti} indice={indice} />
        </p>
        <p className="contatto-cosa">{c.cosa}</p>
        {c.indirizzo && <p className="riga">{c.indirizzo}</p>}
        {(c.telefono || c.web) && (
          <p className="riga forte">
            {c.telefono}
            {c.telefono && c.web ? ' · ' : ''}
            {c.web}
          </p>
        )}
        {c.gps && <p className="riga gps">GPS {c.gps[0]}, {c.gps[1]}</p>}
        {c.avviso && <p className="avviso">{c.avviso}</p>}
      </div>
      {c.gps && <Qr testo={mapsUrl(c.gps)} mm={14} />}
    </div>
  )
}

function Luogo({ l, indice, nomePass, t }: { l: LuogoGuida; indice: Map<string, number>; nomePass?: string; t: TestiStampa }) {
  return (
    <div className="luogo">
      <div className="luogo-testo">
        <p className="luogo-nome">
          {l.nome}
          <Fonti ids={l.fonti} indice={indice} />
        </p>
        <dl>
          {l.indirizzo && (<><dt>{t.luogo.dove}</dt><dd>{l.indirizzo}</dd></>)}
          {l.orari && (<><dt>{t.luogo.orari}</dt><dd>{l.orari}</dd></>)}
          {l.biglietto && (<><dt>{t.luogo.biglietto}</dt><dd>{l.biglietto}</dd></>)}
          {l.pass && (<><dt>{nomePass ?? t.luogo.pass}</dt><dd>{l.pass}</dd></>)}
          {l.telefono && (<><dt>{t.luogo.contatti}</dt><dd>{l.telefono}{l.web ? ` · ${l.web}` : ''}</dd></>)}
          {!l.telefono && l.web && (<><dt>{t.luogo.sito}</dt><dd>{l.web}</dd></>)}
          {l.gps && (<><dt>GPS</dt><dd>{l.gps[0]}, {l.gps[1]} <span className="url">{mapsCorto(l.gps)}</span></dd></>)}
        </dl>
        {l.nota && <p className="avviso">{l.nota}</p>}
      </div>
      {l.gps && <Qr testo={mapsUrl(l.gps)} />}
    </div>
  )
}

/* ---------- Mappa del percorso (SVG schematico, proiezione equirettangolare) ---------- */

type Proiezione = { px: (g: Gps) => [number, number]; w: number; h: number; kmPx: number }

/** Adatta tappe e acque in un riquadro di larghezza fissa, con margini per le etichette. */
function proiezione(punti: Gps[]): Proiezione {
  const lats = punti.map((p) => p[0])
  const lngs = punti.map((p) => p[1])
  const [la0, la1, ln0, ln1] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)]
  const cos = Math.cos((((la0 + la1) / 2) * Math.PI) / 180)
  const larg = Math.max((ln1 - ln0) * cos, 0.01)
  const alt = Math.max(la1 - la0, 0.01)
  const W = 460
  const M = { l: 105, r: 115, t: 50, b: 50 }
  const H = Math.min(700, Math.max(300, ((W - M.l - M.r) * alt) / larg + M.t + M.b))
  const s = Math.min((W - M.l - M.r) / larg, (H - M.t - M.b) / alt)
  const ox = M.l + (W - M.l - M.r - larg * s) / 2
  const oy = M.t + (H - M.t - M.b - alt * s) / 2
  return { px: ([lat, lng]) => [ox + (lng - ln0) * cos * s, oy + (la1 - lat) * s], w: W, h: H, kmPx: s / 111 }
}

function Mappa({ g, aria }: { g: Guida; aria: string }) {
  const { tappe, mappa } = g
  const acque = mappa.acque ?? []
  const { px, w, h, kmPx } = proiezione([...tappe.map((t) => t.gps), ...acque.flatMap((a) => a.punti)])
  const p = (nome: string) => {
    const t = tappe.find((t) => t.nome.startsWith(nome))
    return t ? px(t.gps) : undefined
  }
  const linea = (nomi: string[]) => nomi.map(p).filter((q): q is [number, number] => Boolean(q)).map((q) => q.join(',')).join(' ')
  const poly = (pts: Gps[]) => pts.map((q) => px(q).join(',')).join(' ')
  const km = mappa.scalaKm ?? 50
  const kmLen = km * kmPx
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mappa" role="img" aria-label={aria}>
      {acque.map((a) => (<polygon key={a.nome} points={poly(a.punti)} fill="#cfdde3" />))}
      {acque.map((a) => {
        const [x, y] = px(a.etichetta)
        return <text key={a.nome + 't'} x={x} y={y} className="m-acqua" textAnchor={a.allinea ?? 'start'}>{a.nome}</text>
      })}
      {mappa.ritorno && <polyline points={linea(mappa.ritorno)} fill="none" stroke="#B3261E" strokeWidth="1.6" strokeDasharray="4 3" />}
      <polyline points={linea(mappa.percorso)} fill="none" stroke="#B3261E" strokeWidth="2.4" strokeLinejoin="round" />
      {tappe.map((t) => {
        const [x, y] = px(t.gps)
        const pos = t.etichetta ?? 'destra'
        const dx = pos === 'destra' ? 8 : pos === 'sinistra' ? -8 : 0
        const dy = pos === 'sopra' ? -18 : pos === 'sotto' ? 15 : 3
        const anchor = pos === 'sinistra' ? 'end' : pos === 'destra' ? 'start' : 'middle'
        return (
          <g key={t.nome}>
            <circle cx={x} cy={y} r="4.2" fill="#fff" stroke="#161412" strokeWidth="1.6" />
            <text x={x + dx} y={y + dy} textAnchor={anchor} className="m-nome">{t.nome}</text>
            <text x={x + dx} y={y + dy + 10} textAnchor={anchor} className="m-giorno">{t.giorno}</text>
          </g>
        )
      })}
      <g transform={`translate(${w - 20 - kmLen} ${h - 22})`}>
        <line x1="0" y1="0" x2={kmLen} y2="0" stroke="#161412" strokeWidth="1.5" />
        <line x1="0" y1="-4" x2="0" y2="4" stroke="#161412" />
        <line x1={kmLen} y1="-4" x2={kmLen} y2="4" stroke="#161412" />
        <text x={kmLen / 2} y="14" textAnchor="middle" className="m-giorno">{km} km</text>
      </g>
      <g transform={`translate(${w - 20} 30)`}>
        <path d="M0 -16 L6 4 L0 0 L-6 4 Z" fill="#161412" />
        <text x="0" y="16" textAnchor="middle" className="m-nome">N</text>
      </g>
    </svg>
  )
}

// Dati ed etichette sempre nella stessa lingua: quella della traduzione se c'è, altrimenti l'italiano.
const etichettaGiorno = (d: GiornoGuida, t: TestiStampa) =>
  d.estensione ? t.estensione(d.estensione) : d.fino ? t.giorni(d.numero, d.fino) : t.giorno(d.numero)

/* ---------- Pagina ---------- */

export default async function GuidaStampa({ params, searchParams }: PageProps<'/[lang]/guide/[slug]/stampa'>) {
  if (SOLO_LOCALE) notFound()
  const { slug, lang } = await params
  const { parte: p } = await searchParams
  const parte = typeof p === 'string' ? p : undefined
  const trovata = guidaDellaPagina(slug, lang)
  if (!trovata) notFound()
  const g: Guida = trovata.guida
  const lingua: Lingua = trovata.lingua
  const t = TESTI_STAMPA[lingua]
  const num = (n: number) => n.toLocaleString(t.numeri)
  // QR e indirizzi verso le pagine del sito nella lingua della guida (/trips/…, /it/viaggi/…, /es/viajes/…)
  const urlSito = (percorso: string) => siteConfig.url + localizza(percorso, lingua)

  const indice = new Map(g.fonti.map((f, i) => [f.id, i + 1]))
  const copertina = copertinaViaggio(g.tripSlug, lingua)
  const creditoCopertina = creditiCopertine[g.tripSlug]
  const meta = getTripMeta(g.tripSlug, lingua)
  const creditiIt = creditiGiornoFoto[g.tripSlug] ?? {}
  // i crediti sono per titolo italiano del giorno: nelle traduzioni si ritrovano per posizione
  const giorniIt = getTripMeta(g.tripSlug, 'it')?.giorni ?? []
  const creditoDi = (i: number) => creditiIt[meta?.giorni[i]?.titoloGiorno ?? ''] ?? creditiIt[giorniIt[i]?.titoloGiorno ?? '']
  const totali = g.pass?.calcolo?.reduce(
    (a, r) => ({ senza: a.senza + r.senzaPass, con: a.con + r.conPass }),
    { senza: 0, con: 0 },
  )
  // Giorni del viaggio, non schede: una scheda può coprire più giorni (`fino`), es. California 9 schede = 19 giorni.
  const giorniTotali = Math.max(...g.giorni.filter((d) => !d.estensione).map((d) => d.fino ?? d.numero))
  const kmTotali = g.giorni.flatMap((d) => d.tratte).reduce((a, t) => a + t.km, 0)

  return (
    <div className="guida" lang={lingua}>
      <style dangerouslySetInnerHTML={{ __html: stileStampa({ paese: g.paese, marchio: siteConfig.brandName, firma: t.di(g.autore), verificato: t.verificato(g.verificatoAl), parte }) }} />

      {/* Copertina */}
      {parte !== 'interno' && (<section className="copertina">
        {copertina && <img src={copertina.immagine} alt={copertina.imageAlt} className="copertina-foto" />}
        <div className="copertina-velo" />
        <div className="copertina-testo">
          <p className="marchio">make it yours.world</p>
          <div>
            <p className="occhiello">{t.guidaPratica(giorniTotali)}</p>
            <h1>{g.titolo}</h1>
            <p className="copertina-sotto">{g.sottotitolo}</p>
            <p className="firma">{t.di(g.autore)}</p>
            <p className="verificato">{t.verificati(g.verificatoAl)}</p>
          </div>
        </div>
      </section>)}

      {parte !== 'copertina' && (<>
      {/* Introduzione e indice */}
      <section className="pagina">
        <p className="occhiello rosso">{t.primaDiCominciare}</p>
        <h2>{t.comeUsare}</h2>
        {g.intro.map((p, i) => (<p key={i} className="testo">{p}</p>))}
        <h3>{t.cosaInPiu}</h3>
        <ul className="puntini">
          {g.cosaInPiu.map((c) => (<li key={c}>{c}</li>))}
        </ul>
        <h3 className="a-capo">{t.indice}</h3>
        <ol className="indice">
          <li>{t.ilPercorso}</li>
          {g.pass && <li>{g.pass.titolo}</li>}
          <li>{t.primaDiPartire}</li>
          {g.giorni.map((d) => (<li key={d.numero}>{etichettaGiorno(d, t)} · {d.titolo}</li>))}
          <li>{t.emergenze}</li>
          <li>{t.contattiUtili}</li>
          <li>{t.budget}</li>
          <li>{t.valigia}</li>
          <li>{t.frasario}</li>
          {g.pagineSito && <li>{t.sulSito}</li>}
          <li>{t.fontiCrediti}</li>
        </ol>
        <h3>{t.comeLeggere}</h3>
        <div className="legenda">
          <p><strong>QR</strong> {t.legendaQr}</p>
          <p><strong>[3]</strong> {t.legendaFonti}</p>
          <p><span className="stato stato-usato">{t.stato.usato}</span> {t.legendaUsato} · <span className="stato stato-non-provato">{t.stato['non-provato']}</span> {t.legendaNonProvato}</p>
        </div>
      </section>

      {/* Mappa */}
      <section className="pagina">
        <p className="occhiello rosso">{t.mappaOffline}</p>
        <h2>{t.ilPercorso}</h2>
        <div className="mappa-griglia">
          <Mappa g={g} aria={t.mappaAria} />
          <div className="mappa-legenda">
            <p className="piccolo">{g.mappa.legenda}</p>
            <table className="tabella stretta">
              <thead><tr><th>{t.colG}</th><th>{t.colTratta}</th><th>{t.colKm}</th><th>{t.colTempo}</th></tr></thead>
              <tbody>
                {g.giorni.flatMap((d) =>
                  d.tratte.map((t, i) => (
                    <tr key={`${d.numero}-${i}`}>
                      <td>{i === 0 ? (d.estensione ? `+${d.estensione}` : d.numero) : ''}</td>
                      <td>{t.da} → {t.a}{t.mezzo && <span className="piccolo"> · {t.mezzo}</span>}</td>
                      <td className="num">{t.km}</td>
                      <td className="num">{ore(t.minuti)}</td>
                    </tr>
                  )),
                )}
                <tr className="totale"><td></td><td>{t.totaleStrada}</td><td className="num">{kmTotali}</td><td></td></tr>
              </tbody>
            </table>
            <p className="piccolo">{g.mappa.notaTempi}{g.mappa.notaTempiFonti && <Fonti ids={g.mappa.notaTempiFonti} indice={indice} />}</p>
          </div>
        </div>
      </section>

      {/* Pass o decisione principale */}
      {g.pass && (
        <section className="pagina">
          <p className="occhiello rosso">{g.pass.occhiello ?? t.primaDecisione}</p>
          <h2>{g.pass.titolo}</h2>
          <p className="testo">{g.pass.regola}<Fonti ids={g.pass.fonti} indice={indice} /></p>
          <table className="tabella">
            <thead><tr><th>{t.seAllora[0]}</th><th>{t.seAllora[1]}</th></tr></thead>
            <tbody>
              {g.pass.scenari.map((s) => (<tr key={s.situazione}><td>{s.situazione}</td><td className="forte">{s.scelta}</td></tr>))}
            </tbody>
          </table>
          {g.pass.calcolo && totali && (<>
            <h3>{g.pass.calcoloTitolo ?? t.contoItinerario}</h3>
            <table className="tabella">
              <thead><tr><th>{t.colVoce}</th><th className="num">{t.senzaPass}</th><th className="num">{t.conPass}</th></tr></thead>
              <tbody>
                {g.pass.calcolo.map((r) => (<tr key={r.voce}><td>{r.voce}</td><td className="num">{r.senzaPass ? num(r.senzaPass) : '—'}</td><td className="num">{r.conPass ? num(r.conPass) : '—'}</td></tr>))}
                <tr className="totale"><td>{t.totale}</td><td className="num">{num(totali.senza)}</td><td className="num">{num(totali.con)}</td></tr>
              </tbody>
            </table>
          </>)}
          {g.pass.esito && <p className="esito">{g.pass.esito}</p>}
        </section>
      )}

      {/* Prima di partire */}
      <section className="pagina">
        <p className="occhiello rosso">{t.daFareACasa}</p>
        <h2>{t.primaDiPartire}</h2>
        {g.primaDiPartire.map((s) => (
          <div key={s.titolo} className="blocco">
            <h3>{s.titolo}</h3>
            <table className="tabella righe">
              <tbody>
                {s.righe.map((r) => (
                  <tr key={r.voce}><th>{r.voce}</th><td>{r.valore}{r.fonti && <Fonti ids={r.fonti} indice={indice} />}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      {/* Giorni */}
      {g.giorni.map((d) => {
        const gm = meta?.giorni[d.numero - 1]
        const credito = gm ? creditoDi(d.numero - 1) : undefined
        return (
          <section key={d.numero} className="pagina giorno">
            <div className="giorno-testa">
              <span className="giorno-num">{d.estensione ? `+${d.estensione}` : d.numero}{d.fino ? <span className="giorno-fino">-{d.fino}</span> : null}</span>
              <div className="giorno-titolo">
                <p className="occhiello rosso">{etichettaGiorno(d, t)}</p>
                <h2>{d.titolo}</h2>
              </div>
              {d.paginaSito && (
                <div className="giorno-sito">
                  <Qr testo={urlSito(d.paginaSito)} mm={12} />
                  <p>{t.sulSitoQr}</p>
                </div>
              )}
            </div>
            {gm?.immagine && (
              <figure className="giorno-foto">
                <img src={gm.immagine} alt={gm.imageAlt ?? ''} />
                {credito && <figcaption>{t.foto(credito.autore, credito.licenza)}</figcaption>}
              </figure>
            )}
            <p className="testo racconto">{d.racconto}</p>
            <h3>{t.laStrada}</h3>
            {d.tratte.length === 0 && <p className="testo">{d.senzaStrada ?? t.nessunoSpostamento}</p>}
            {d.tratte.length > 0 && <table className="tabella stretta">
              <tbody>
                {d.tratte.map((tr) => (
                  <tr key={tr.da + tr.a}>
                    <td>{tr.da} → {tr.a}</td>
                    <td className="num">{tr.km} km</td>
                    <td className="num">{ore(tr.minuti)}</td>
                    <td className="piccolo">{[tr.mezzo, tr.nelMioViaggio ? t.io(tr.nelMioViaggio) : ''].filter(Boolean).join(' · ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>}
            {d.luoghi.length > 0 && <h3>{t.iPosti}</h3>}
            {d.luoghi.map((l) => (<Luogo key={l.nome} l={l} indice={indice} nomePass={g.pass?.nome} t={t} />))}
            {d.mangiare.length > 0 && <h3>{t.mangiareBere}</h3>}
            {d.mangiare.map((c) => (<Contatto key={c.nome} c={c} indice={indice} t={t} />))}
            <div className="riquadri">
              <div className="riquadro">
                <p className="riquadro-titolo">{t.dormire}</p>
                <p>{d.dormire}</p>
              </div>
              {d.costiNoti && (
                <div className="riquadro">
                  <p className="riquadro-titolo">{t.speseAnnotate}</p>
                  {d.costiNoti.map((c) => (<p key={c}>{c}</p>))}
                </div>
              )}
            </div>
            {d.nota && <p className="nota"><strong>{t.notaPratica}</strong> {d.nota}</p>}
          </section>
        )
      })}

      {/* Emergenze */}
      <section className="pagina">
        <p className="occhiello rosso">{t.aPortataDiMano}</p>
        <h2>{t.emergenze}</h2>
        <table className="tabella righe numeri">
          <tbody>
            {g.emergenze.numeri.map((r) => (
              <tr key={r.voce}><th>{r.voce}</th><td className="forte">{r.valore}{r.fonti && <Fonti ids={r.fonti} indice={indice} />}</td></tr>
            ))}
          </tbody>
        </table>
        <h3>{t.ambasciata}</h3>
        {g.emergenze.ambasciata.map((c) => (<Contatto key={c.nome} c={c} indice={indice} t={t} />))}
        <h3>{t.ospedali}</h3>
        <table className="tabella">
          <tbody>
            {g.emergenze.ospedali.map((o) => (
              <tr key={o.nome}>
                <td><span className="forte">{o.nome}</span><br /><span className="piccolo">{o.cosa}{o.indirizzo ? ` · ${o.indirizzo}` : ''}</span>{o.avviso && <><br /><span className="piccolo">{o.avviso}</span></>}</td>
                <td className="num forte">{o.telefono ?? '—'}<Fonti ids={o.fonti} indice={indice} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Contatti */}
      <section className="pagina">
        <p className="occhiello rosso">{t.rubrica}</p>
        <h2>{t.contattiUtili}</h2>
        {g.contatti.map((gr) => (
          <div key={gr.gruppo} className="blocco">
            <h3>{gr.gruppo}</h3>
            {gr.nota && <p className="piccolo">{gr.nota}{gr.notaFonti && <Fonti ids={gr.notaFonti} indice={indice} />}</p>}
            {gr.voci.map((c) => (<Contatto key={c.nome} c={c} indice={indice} t={t} />))}
          </div>
        ))}
      </section>

      {/* Budget */}
      <section className="pagina">
        <p className="occhiello rosso">{t.daCompilare}</p>
        <h2>{t.budget}</h2>
        <p className="piccolo">{g.budget.nota}</p>
        <table className="tabella budget">
          <thead><tr><th>{t.colVoce}</th><th>{t.colCostoNoto}</th><th>{t.colPrevisto}</th><th>{t.colSpeso}</th></tr></thead>
          <tbody>
            {g.budget.righe.map((r) => (
              <tr key={r.voce}>
                <td>{r.voce}{r.nota && <span className="piccolo"> · {r.nota}</span>}</td>
                <td className="num">{r.costo ?? ''}</td>
                <td className="vuoto"></td>
                <td className="vuoto"></td>
              </tr>
            ))}
            <tr className="totale"><td>{t.totale}</td><td></td><td className="vuoto"></td><td className="vuoto"></td></tr>
          </tbody>
        </table>
        {g.budget.cambio && <p className="piccolo">{g.budget.cambio}{g.budget.cambioFonti && <Fonti ids={g.budget.cambioFonti} indice={indice} />}</p>}
      </section>

      {/* Valigia */}
      <section className="pagina">
        <p className="occhiello rosso">{t.daSpuntare}</p>
        <h2>{t.valigia}</h2>
        <div className="colonne">
          {g.valigia.map((gr) => (
            <div key={gr.gruppo} className="blocco">
              <h3>{gr.gruppo}</h3>
              <ul className="spunta">
                {gr.voci.map((v) => (<li key={v}><span className="casella" />{v}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Frasario */}
      <section className="pagina">
        <p className="occhiello rosso">{g.lingua.nome}</p>
        <h2>{t.frasario}</h2>
        <p className="piccolo">{g.lingua.pronuncia}</p>
        <div className="colonne">
          {g.frasario.map((gr) => (
            <div key={gr.gruppo} className="blocco">
              <h3>{gr.gruppo}</h3>
              <table className="tabella frasi">
                <tbody>
                  {gr.frasi.map((f) => (
                    <tr key={f.it}><td>{f.it}</td><td className="ar">{f.loc}{f.scritto && <span className="scritto"><br />{f.scritto}</span>}{f.nota && <span className="piccolo"><br />{f.nota}</span>}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <div className="blocco">
            <h3>{t.numeriFrasario}</h3>
            <table className="tabella frasi">
              <tbody>
                {g.numeri.map((f) => (<tr key={f.it}><td className="num">{f.it}</td><td className="ar">{f.loc}{f.scritto && <span className="scritto"> {f.scritto}</span>}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pagine del sito */}
      {g.pagineSito && (
        <section className="pagina">
          <p className="occhiello rosso">{t.perApprofondire}</p>
          <h2>{t.sulSito}</h2>
          <p className="piccolo">{t.sulSitoNota}</p>
          <div className="qr-griglia">
            {g.pagineSito.map((ps) => (
              <div key={ps.path} className="qr-voce">
                <Qr testo={urlSito(ps.path)} mm={20} />
                <p className="forte">{ps.titolo}</p>
                <p className="url">{urlSito(ps.path).replace(/^https?:\/\//, '')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fonti */}
      <section className="pagina fonti-pagina">
        <p className="occhiello rosso">{t.appendice}</p>
        <h2>{t.fontiCrediti}</h2>
        <p className="piccolo">{g.consultate}</p>
        <ol className="elenco-fonti">
          {g.fonti.map((f) => (<li key={f.id}>{f.titolo} · <span className="url">{f.url.replace(/^https?:\/\/(www\.)?/, '')}</span></li>))}
        </ol>
        <h3>{t.nonVerificato}</h3>
        <ul className="puntini piccolo">
          {g.nonVerificato.map((n) => (<li key={n}>{n}</li>))}
        </ul>
        <h3>{t.fotoTitolo}</h3>
        <p className="piccolo">
          {creditoCopertina ? t.copertina(creditoCopertina.autore, creditoCopertina.licenza) : ''}
          {meta?.giorni.map((gm, i) => {
            const c = creditoDi(i)
            const n = gm.titoloGiorno.match(/(?:Giorno|Day|D[ií]a)\s+(\d+)/i)?.[1] ?? String(i + 1)
            return c ? t.fotoGiorno(n, c.autore, c.licenza) : ''
          })}
        </p>
        <p className="piccolo colophon">
          {siteConfig.brandName} · {urlSito(`/viaggi/${g.tripSlug}`).replace(/^https?:\/\//, '')} · {t.colophon}
        </p>
      </section>
      </>)}
    </div>
  )
}
