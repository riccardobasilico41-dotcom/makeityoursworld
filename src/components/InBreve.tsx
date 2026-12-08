import { CalendarDays, Clock, Gauge, Heart, MapPinned, Wallet, type LucideIcon } from 'lucide-react'
import { richNodes } from '@/components/ui/Rich'
import { ScaricaGuida } from '@/components/ScaricaGuida'
import type { DatiInBreve } from '@/lib/riepilogo-viaggio'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    titolo: 'In breve',
    durata: 'Durata',
    quando: 'Quando',
    migliore: 'Periodo migliore',
    tappe: 'Tappe principali',
    budget: 'Budget indicativo',
    ritmo: 'Ritmo',
    perChi: 'Per chi è',
  },
  en: {
    titolo: 'At a glance',
    durata: 'Length',
    quando: 'When',
    migliore: 'Best time to go',
    tappe: 'Main stops',
    budget: 'Estimated budget',
    ritmo: 'Pace',
    perChi: 'Who it suits',
  },
  es: {
    titolo: 'En resumen',
    durata: 'Duración',
    quando: 'Cuándo',
    migliore: 'Mejor época',
    tappe: 'Paradas principales',
    budget: 'Presupuesto orientativo',
    ritmo: 'Ritmo',
    perChi: 'Para quién es',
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
    { label: dati.quandoMigliore ? t.migliore : t.quando, value: dati.quando, icona: CalendarDays },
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
