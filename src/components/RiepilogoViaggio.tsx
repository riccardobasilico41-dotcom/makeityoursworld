import { Compass, Globe2, Route, Sparkles, Users, PlaneLanding } from 'lucide-react'
import { InfoPratiche } from '@/components/scheda/Blocchi'
import { datiRiepilogo } from '@/lib/riepilogo-viaggio'
import { getPaese } from '@/lib/geo'
import { AREE } from '@/lib/aree'
import { areaDelPaese, paesiDelViaggio } from '@/lib/viaggi-filtri'
import { etichetta } from '@/lib/i18n/etichette'
import type { Viaggio } from '@/lib/viaggi'
import type { TripMeta } from '@/lib/types'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    aeroporto: "Dall'aeroporto",
    muoversi: 'Come ci si muove',
    paesi: 'Paesi e area',
    stile: 'Tipo di viaggio',
    conChi: 'Con chi',
    comeHoViaggiato: 'Come ho viaggiato',
  },
  en: {
    aeroporto: 'From the airport',
    muoversi: 'Getting around',
    paesi: 'Countries and area',
    stile: 'Type of trip',
    conChi: 'Who I travelled with',
    comeHoViaggiato: 'How I travelled',
  },
  es: {
    aeroporto: 'Desde el aeropuerto',
    muoversi: 'Cómo moverse',
    paesi: 'Países y zona',
    stile: 'Tipo de viaje',
    conChi: 'Con quién',
    comeHoViaggiato: 'Cómo viajé',
  },
} satisfies Record<Lingua, Record<string, string>>

/** Paesi del viaggio con il link alla loro pagina, poi l'area con il link alla pagina dell'area. */
function paesiEArea(slug: string, lingua: Lingua): string | undefined {
  const paesi = paesiDelViaggio(slug)
  const link = paesi
    .map((p) => {
      const nome = getPaese(p, lingua)?.nome
      return nome ? `[${nome}](/destinazioni/${p})` : null
    })
    .filter(Boolean)
  const aree = [...new Set(paesi.map(areaDelPaese).filter((a): a is string => !!a))]
    .map((a) => AREE.find((x) => x.slug === a))
    .filter((a) => !!a)
    .map((a) => `[${a.nome[lingua]}](/aree/${a.slug})`)
  const parti = [link.join(' · '), aree.join(' · ')].filter(Boolean)
  return parti.length ? parti.join(' — ') : undefined
}

/** Lo stile del viaggio (TripMeta.stile), tradotto e senza doppioni. */
function stile(meta: TripMeta, lingua: Lingua): string | undefined {
  const voci = [...new Set(meta.stile.map((s) => etichetta(s.trim(), lingua)).filter(Boolean))]
  if (voci.length === 0) return undefined
  const testo = voci.join(' · ')
  return testo.charAt(0).toUpperCase() + testo.slice(1)
}

/**
 * Informazioni pratiche subito sotto l'apertura: stessa griglia con icone delle schede
 * destinazione/esperienza (`InfoPratiche`), così le pagine si somigliano. Le voci senza dato
 * non compaiono. Durata, periodo, tappe, budget, ritmo e «adatto a» sono nell'«In breve»
 * dentro l'apertura (`InBreve`) e qui non si ripetono; qui restano aeroporto, spostamenti,
 * Paesi (con link alle pagine Paese) e area, tipo di viaggio e compagni. L'id
 * `scheda-riassuntiva` resta quello a cui puntano i link «Come spostarsi» delle pagine Paese.
 */
export async function RiepilogoViaggio({ viaggio, meta }: { viaggio: Viaggio; meta: TripMeta }) {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const d = datiRiepilogo(viaggio, meta, lingua)
  return (
    <div id="scheda-riassuntiva" className="scroll-mt-4">
      <InfoPratiche
        voci={[
          { label: t.aeroporto, value: d.aeroporto, icona: PlaneLanding },
          { label: t.muoversi, value: d.muoversi, icona: Route },
          { label: t.paesi, value: paesiEArea(viaggio.slug, lingua), icona: Globe2 },
          { label: t.stile, value: stile(meta, lingua), icona: Sparkles },
          // «Con chi» è il dato strutturato (TripMeta.compagnia), solo se noto; «Come ho viaggiato» il testo libero
          { label: t.conChi, value: d.compagnia, icona: Users },
          { label: t.comeHoViaggiato, value: d.comeHoViaggiato, icona: Compass },
        ]}
      />
    </div>
  )
}
