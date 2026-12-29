import type React from 'react'
import { CalendarCheck, CalendarDays, Clock, Gauge, Heart, MapPinned, Wallet, type LucideIcon } from 'lucide-react'
import { richNodes } from '@/components/ui/Rich'
import { ScaricaGuida } from '@/components/ScaricaGuida'
import type { DatiInBreve } from '@/lib/riepilogo-viaggio'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    titolo: 'In breve',
    durata: 'Durata',
    quando: 'Quando andare',
    ilMioViaggio: 'Il mio viaggio',
    tappe: 'Tappe principali',
    budget: 'Budget indicativo',
    ritmo: 'Ritmo',
    perChi: 'Per chi è',
    nGiorni: 'giorni',
    nTappe: 'tappe',
    nBudget: 'euro a persona',
    nMesi: 'periodo migliore',
  },
  en: {
    titolo: 'At a glance',
    durata: 'Length',
    quando: 'Best time to go',
    ilMioViaggio: 'My trip',
    tappe: 'Main stops',
    budget: 'Estimated budget',
    ritmo: 'Pace',
    perChi: 'Who it suits',
    nGiorni: 'days',
    nTappe: 'stops',
    nBudget: 'euros per person',
    nMesi: 'best time',
  },
  es: {
    titolo: 'En resumen',
    durata: 'Duración',
    quando: 'Cuándo ir',
    ilMioViaggio: 'Mi viaje',
    tappe: 'Paradas principales',
    budget: 'Presupuesto orientativo',
    ritmo: 'Ritmo',
    perChi: 'Para quién es',
    nGiorni: 'días',
    nTappe: 'paradas',
    nBudget: 'euros por persona',
    nMesi: 'mejor época',
  },
} satisfies Record<Lingua, Record<string, string>>

/**
 * «In breve» in cima alla pagina viaggio, dentro l'apertura subito dopo titolo e attacco: visibile
 * senza scorrere su desktop, il più in alto possibile su mobile. Una frase di sintesi
 * autosufficiente (la stessa che va nella `description` del JSON-LD), i sei dati che servono a
 * decidere e, accanto al titolo, il pulsante della guida PDF col suo peso. Le altre voci pratiche (aeroporto,
 * spostamenti, Paesi, tipo di viaggio, compagni) restano nel riepilogo sotto l'apertura
 * (`RiepilogoViaggio`), senza ripetere queste.
 */
export function InBreve({ dati, lingua, slug }: { dati: DatiInBreve; lingua: Lingua; slug: string }) {
  const t = T[lingua]
  const voci: { label: string; value?: string; icona: LucideIcon; largo?: boolean }[] = [
    { label: t.durata, value: dati.durata, icona: Clock },
    // il periodo ideale c'è per ogni viaggio; quello in cui è partito Rick solo se è certo
    { label: t.quando, value: dati.quando, icona: CalendarDays },
    { label: t.ilMioViaggio, value: dati.ilMioViaggio, icona: CalendarCheck },
    { label: t.budget, value: dati.budget, icona: Wallet },
    { label: t.ritmo, value: dati.ritmo, icona: Gauge },
    { label: t.tappe, value: dati.tappeInOrdine ?? dati.tappe, icona: MapPinned, largo: true },
    { label: t.perChi, value: dati.adattoA, icona: Heart, largo: true },
  ].filter((v) => v.value?.trim())
  // voci corte su due colonne, quelle lunghe a riga intera; con un numero dispari di voci corte l'ultima
  // allarga fino in fondo alla riga, così la griglia non ha buchi
  const corte = voci.filter((v) => !v.largo)
  const ultimaDispari = corte.length % 2 === 1 ? corte.at(-1)?.label : undefined

  return (
    <section id="in-breve" aria-labelledby="in-breve-titolo" className="scroll-mt-24 scheda-riquadro bg-white p-5 sm:p-6">
      {/* il pulsante della guida sta in alto, accanto al titolo: su desktop resta in vista senza scorrere */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 id="in-breve-titolo" className="occhiello">
          {t.titolo}
        </h2>
        <div className="w-full empty:hidden sm:w-auto">
          <ScaricaGuida slug={slug} variante="riquadro" />
        </div>
      </div>
      <NumeriChiave dati={dati} lingua={lingua} />
      <p className="mt-3 text-base leading-relaxed text-ink text-pretty">{dati.sintesi}</p>
      {voci.length > 0 && (
        <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-ink/15 pt-4 sm:grid-cols-2">
          {voci.map(({ label, value, icona: Icona, largo }) => (
            <div key={label} className={`flex min-w-0 gap-3 ${largo || label === ultimaDispari ? 'sm:col-span-2' : ''}`}>
              <Icona size={18} aria-hidden className="mt-0.5 shrink-0 text-rosso" />
              <div className="min-w-0">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-stone/85 sm:text-xs">{label}</dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">{richNodes(value!)}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

/**
 * I numeri che servono a decidere, grandi e con il carattere dei titoli: giorni, tappe, budget e
 * mesi migliori, presi dagli stessi dati dell'«In breve». Una voce senza dato non compare.
 */
function NumeriChiave({ dati, lingua }: { dati: DatiInBreve; lingua: Lingua }) {
  const t = T[lingua]
  const giorni = dati.durata?.match(/(\d+)\s*(?:giorni|days|días|dias)/i)?.[1]
  // «2.300-3.500 €», «da 1.200 €», «€1,500–2,000»: la prima cifra o fascia in euro
  const euro = dati.budget?.match(/(\d[\d.,]*(?:\s*[-–]\s*\d[\d.,]*)?)\s*€|€\s*(\d[\d.,]*(?:\s*[-–]\s*\d[\d.,]*)?)/)
  const budget = euro ? (euro[1] ?? euro[2]).replace(/\s*[-–]\s*/, '–') : undefined
  const voci = [
    giorni && { valore: giorni, label: t.nGiorni },
    dati.numeroTappe > 1 && { valore: String(dati.numeroTappe), label: t.nTappe },
    budget && { valore: budget, label: t.nBudget, piccolo: budget.length > 5 },
    dati.mesiMigliori && dati.mesiMigliori.length <= 14 && { valore: dati.mesiMigliori, label: t.nMesi, piccolo: true },
  ].filter(Boolean) as { valore: string; label: string; piccolo?: boolean }[]
  if (voci.length < 2) return null
  return (
    <dl
      className="mt-4 grid border-y-2 border-ink [grid-template-columns:repeat(var(--n),minmax(0,1fr))] max-sm:[grid-template-columns:repeat(var(--nm),auto)]"
      style={{ '--n': voci.length, '--nm': Math.min(voci.length, 3) } as React.CSSProperties}
    >
      {voci.map((v, i) => (
        <div key={v.label} className={`flex min-w-0 flex-col justify-end py-3 ${i > 0 ? 'border-l border-ink/15 pl-3' : ''} ${voci.length === 4 && i === 3 ? 'max-sm:col-span-3 max-sm:border-l-0 max-sm:border-t max-sm:pl-0' : ''}`}>
          <dd className={`font-display font-extrabold leading-none tracking-tight text-rosso tabular-nums ${v.piccolo ? 'text-lg leading-tight [overflow-wrap:anywhere] lg:text-2xl' : 'whitespace-nowrap text-4xl sm:text-5xl'}`}>{v.valore}</dd>
          <dt className="order-first mb-1.5 text-[11px] font-semibold uppercase leading-tight tracking-wider text-stone/85">{v.label}</dt>
        </div>
      ))}
    </dl>
  )
}
