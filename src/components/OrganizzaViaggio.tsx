import Link from '@/components/ui/Link'
import { ArrowDown, ArrowUpRight, BedDouble, Car, Luggage, ShieldCheck, Smartphone, Ticket, TrainFront } from 'lucide-react'
import { linkDaHref, prenota, type LinkPartner } from '@/lib/affiliazioni'
import { AvvisoAffiliati, LinkEsterno } from '@/components/LinkPartner'
import type { ListaAttrezzatura } from '@/content/attrezzatura'
import { linguaCorrente } from '@/lib/i18n/server'
import { etichetta } from '@/lib/i18n/etichette'
import type { Lingua } from '@/lib/i18n/config'
import type { ReactNode } from 'react'
import type { LuogoDaPrenotare } from '@/lib/prenota-viaggio'

const T = {
  it: {
    prenotaTappe: 'Prenota le stesse tappe',
    organizza: 'Organizza il viaggio',
    hotelIn: 'Hotel',
    tour: 'Tour',
    altro: 'Altro',
    hotelBooking: 'Hotel su Booking',
    hotelTrip: 'anche su Trip.com',
    visite: 'Visite e attività su GetYourGuide',
    treniCina: 'Treni in Cina',
    altaVelocita: 'Alta velocità cinese',
    assicurazione: 'Assicurazione',
    assicurazioneViaggio: 'Assicurazione di viaggio',
    internet: 'Internet',
    esimPer: (paese: string) => `eSIM per ${paese}`,
    esimIllimitata: 'eSIM dati illimitati',
    auto: 'Auto',
    noleggio: 'Noleggio auto',
    voli: 'Voli',
    voliPer: (paese: string) => `Voli per ${paese}`,
    cosaPortare: 'Cosa portare',
    laLista: 'La lista:',
    affiliati:
      'Alcuni link sono affiliati: se prenoti, il sito riceve una piccola commissione, senza costi in più per te.',
    comeFunziona: 'Come funziona',
    prenota: 'Prenota',
    affiliatiBreve: 'Link affiliati, senza costi in più per te.',
  },
  en: {
    prenotaTappe: 'Book the same stops',
    organizza: 'Plan the trip',
    hotelIn: 'Hotels',
    tour: 'Tours',
    altro: 'More',
    hotelBooking: 'Hotels on Booking',
    hotelTrip: 'also on Trip.com',
    visite: 'Tours and activities on GetYourGuide',
    treniCina: 'Trains in China',
    altaVelocita: 'Chinese high-speed rail',
    assicurazione: 'Insurance',
    assicurazioneViaggio: 'Travel insurance',
    internet: 'Internet',
    esimPer: (paese: string) => `eSIM for ${paese}`,
    esimIllimitata: 'Unlimited data eSIM',
    auto: 'Car',
    noleggio: 'Car rental',
    voli: 'Flights',
    voliPer: (paese: string) => `Flights to ${paese}`,
    cosaPortare: 'What to pack',
    laLista: 'The list:',
    affiliati:
      'Some links are affiliate links: if you book, the site earns a small commission at no extra cost to you.',
    comeFunziona: 'How it works',
    prenota: 'Book',
    affiliatiBreve: 'Affiliate links, at no extra cost to you.',
  },
  es: {
    prenotaTappe: 'Reserva las mismas paradas',
    organizza: 'Organiza el viaje',
    hotelIn: 'Hoteles',
    tour: 'Tours',
    altro: 'Más',
    hotelBooking: 'Hoteles en Booking',
    hotelTrip: 'también en Trip.com',
    visite: 'Visitas y actividades en GetYourGuide',
    treniCina: 'Trenes en China',
    altaVelocita: 'Alta velocidad china',
    assicurazione: 'Seguro',
    assicurazioneViaggio: 'Seguro de viaje',
    internet: 'Internet',
    esimPer: (paese: string) => `eSIM para ${paese}`,
    esimIllimitata: 'eSIM de datos ilimitados',
    auto: 'Coche',
    noleggio: 'Alquiler de coche',
    voli: 'Vuelos',
    voliPer: (paese: string) => `Vuelos a ${paese}`,
    cosaPortare: 'Qué llevar',
    laLista: 'La lista:',
    affiliati:
      'Algunos enlaces son de afiliados: si reservas, el sitio recibe una pequeña comisión, sin coste adicional para ti.',
    comeFunziona: 'Cómo funciona',
    prenota: 'Reservar',
    affiliatiBreve: 'Enlaces de afiliados, sin coste adicional para ti.',
  },
} satisfies Record<Lingua, Record<string, string | ((paese: string) => string)>>

type Voce = { etichetta: string; href: string; nota?: string }

function Esterno({ voce }: { voce: Voce }) {
  const l = linkDaHref(voce.href)
  return (
    <a
      href={l.href}
      target="_blank"
      rel={l.rel}
      className="group inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-white px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink hover:text-rosso"
    >
      {voce.etichetta}
      {voce.nota && <span className="text-xs text-stone">· {voce.nota}</span>}
      <ArrowUpRight size={13} aria-hidden="true" className="text-stone group-hover:text-rosso" />
    </a>
  )
}

/** Una riga della striscia: icona, etichetta e link testuali separati da un punto. */
function Riga({
  icona: Icona,
  titolo,
  voci,
}: {
  icona: typeof BedDouble
  titolo: string
  voci: { testo: string; nota?: string; link: LinkPartner }[]
}) {
  return (
    <div className="grid gap-1 border-t border-ink/10 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone">
        <Icona size={15} aria-hidden="true" className="text-rosso" />
        {titolo}
      </dt>
      <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
        {voci.map((v, i) => (
          <span key={v.link.href} className="inline-flex items-baseline gap-2">
            {i > 0 && <span aria-hidden="true" className="text-stone/60">·</span>}
            <LinkEsterno voce={v.link} className="min-h-8">
              {v.testo}
              {v.nota && <span className="ml-1 text-xs text-stone no-underline">{v.nota}</span>}
            </LinkEsterno>
          </span>
        ))}
      </dd>
    </div>
  )
}

/**
 * «Organizza il viaggio»: una striscia compatta, in tono editoriale, con i link per
 * cercare hotel e tour nelle tappe dell'itinerario, l'eSIM per il Paese e l'assicurazione.
 * Con gli ID di affiliazione vuoti (site-config `affiliati`) sono link normali; l'avviso
 * «link affiliati» compare da solo quando almeno uno dei link mostrati è affiliato.
 */
export async function OrganizzaViaggio({
  luoghi: tappe,
  paese,
  asia,
  cina,
  lista,
  guida,
}: {
  /** Luoghi dove dormire e cosa prenotare, nell'ordine del viaggio (`luoghiDaPrenotare`). */
  luoghi: LuogoDaPrenotare[]
  paese: string
  asia: boolean
  cina: boolean
  lista?: ListaAttrezzatura
  /** Pulsante della guida PDF del viaggio (ScaricaGuida), in fondo al blocco. */
  guida?: ReactNode
}) {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const paeseVisto = etichetta(paese, lingua)
  // il luogo e il suo Paese nella lingua della pagina («Tulum, Mexico»), non il titolo della tappa
  const luoghi = tappe.slice(0, 5)
  if (luoghi.length === 0) luoghi.push({ nome: paeseVisto, paese: '' })
  const conPaese = (l: LuogoDaPrenotare) => (l.paese && l.paese !== l.nome ? `${l.nome}, ${l.paese}` : l.nome)

  const hotel = luoghi.map((l) => ({ testo: l.nome, link: prenota.hotel(conPaese(l), lingua) }))
  if (asia) hotel.push({ testo: t.hotelTrip, link: prenota.hotelAsia(luoghi[0].nome, lingua) })
  const tour = luoghi.map((l) => ({ testo: l.nome, link: prenota.tour(conPaese(l), lingua) }))
  const esim = [
    { testo: t.esimPer(paeseVisto), nota: 'Airalo', link: prenota.esim(lingua) },
    { testo: t.esimIllimitata, nota: 'Holafly', link: prenota.esimAlternativa(lingua) },
  ]
  const assicurazione = [{ testo: t.assicurazioneViaggio, nota: 'Heymondo', link: prenota.assicurazione(lingua) }]
  const treni = cina ? [{ testo: t.altaVelocita, nota: 'Trip.com', link: prenota.treniCina(lingua) }] : []
  const altro = [
    { testo: t.noleggio, nota: 'DiscoverCars', link: prenota.auto(lingua) },
    { testo: t.voliPer(paeseVisto), nota: 'Skyscanner', link: prenota.voli(lingua) },
  ]
  const tutti = [...hotel, ...tour, ...esim, ...assicurazione, ...treni, ...altro].map((v) => v.link)

  return (
    <section id="organizza" aria-labelledby="organizza-titolo" className="scroll-mt-24 border-y-2 border-ink py-5">
      <h2 id="organizza-titolo" className="font-display text-xl text-ink sm:text-2xl">
        {t.organizza}
      </h2>
      <dl className="mt-3">
        <Riga icona={BedDouble} titolo={t.hotelIn} voci={hotel} />
        <Riga icona={Ticket} titolo={t.tour} voci={tour} />
        <Riga icona={Smartphone} titolo={t.internet} voci={esim} />
        <Riga icona={ShieldCheck} titolo={t.assicurazione} voci={assicurazione} />
        {treni.length > 0 && <Riga icona={TrainFront} titolo={t.treniCina} voci={treni} />}
        <Riga icona={Car} titolo={t.altro} voci={altro} />
        {lista && (
          <div className="grid gap-1 border-t border-ink/10 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
            <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone">
              <Luggage size={15} aria-hidden="true" className="text-rosso" />
              {t.cosaPortare}
            </dt>
            <dd className="text-sm">
              <Link href={`/attrezzatura/${lista.slug}`} className="text-ink underline decoration-rosso decoration-2 underline-offset-[3px] hover:text-rosso">
                {t.laLista} {lista.titolo}
              </Link>
            </dd>
          </div>
        )}
      </dl>
      {guida && <div className="mt-4">{guida}</div>}
      <AvvisoAffiliati link={tutti} lingua={lingua} className="mt-2 border-t border-ink/10 pt-3" />
    </section>
  )
}

/** Pulsante compatto per esperienze e destinazioni. */
export async function PrenotaQui({ voci }: { voci: Voce[] }) {
  const t = T[await linguaCorrente()]
  return (
    <div className="border-2 border-ink bg-cream p-5">
      <p className="font-display text-lg text-ink">{t.prenota}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {voci.map((v) => (
          <Esterno key={v.href} voce={v} />
        ))}
      </div>
      {voci.some((v) => linkDaHref(v.href).affiliato) && (
        <p className="mt-3 text-xs leading-relaxed text-stone">
          {t.affiliatiBreve}{' '}
          <Link href="/trasparenza" className="underline underline-offset-2 hover:text-rosso">
            {t.comeFunziona}
          </Link>
        </p>
      )}
    </div>
  )
}

const TP = {
  it: {
    titolo: 'Prenota questo viaggio',
    lead: 'Le ricerche partono dai posti dove ho dormito: date e prezzi li scegli tu sul sito del partner.',
    dormire: (luogo: string) => `Dormire a ${luogo}`,
    tour: (luogo: string) => `Tour ed esperienze in ${luogo}`,
    auto: 'Noleggio auto',
    treni: 'Treni ad alta velocità',
    esim: 'eSIM per i dati',
    assicurazione: 'Assicurazione di viaggio',
    tutti: (n: number) => (n > 1 ? `Hotel e tour di tutte le ${n} tappe` : 'Tutti i link per organizzare il viaggio'),
  },
  en: {
    titolo: 'Book this trip',
    lead: 'The searches start from the places I slept in: you pick dates and prices on the partner’s site.',
    dormire: (luogo: string) => `Stay in ${luogo}`,
    tour: (luogo: string) => `Tours and activities in ${luogo}`,
    auto: 'Car rental',
    treni: 'High-speed trains',
    esim: 'Data eSIM',
    assicurazione: 'Travel insurance',
    tutti: (n: number) => (n > 1 ? `Hotels and tours for all ${n} stops` : 'All the links to plan the trip'),
  },
  es: {
    titolo: 'Reserva este viaje',
    lead: 'Las búsquedas parten de los sitios donde dormí: fechas y precios los eliges tú en la web del socio.',
    dormire: (luogo: string) => `Dormir en ${luogo}`,
    tour: (luogo: string) => `Tours y actividades en ${luogo}`,
    auto: 'Alquiler de coche',
    treni: 'Trenes de alta velocidad',
    esim: 'eSIM de datos',
    assicurazione: 'Seguro de viaje',
    tutti: (n: number) => (n > 1 ? `Hoteles y tours de las ${n} paradas` : 'Todos los enlaces para organizar el viaje'),
  },
} satisfies Record<Lingua, Record<string, string | ((x: never) => string)>>

/**
 * «Prenota questo viaggio»: un riquadro compatto subito dopo «In breve», con 3-4 azioni costruite
 * dai dati del viaggio (dove dormire nella prima tappa, tour nel Paese, auto o treni o eSIM,
 * assicurazione) e l'ancora alla striscia completa #organizza, che su mobile sta a ~20.000 px.
 * Stessi link e stessa logica rel/avviso di «Organizza il viaggio».
 */
export async function PrenotaViaggio({
  luoghi,
  paese,
  auto,
  cina,
}: {
  luoghi: LuogoDaPrenotare[]
  /** Paese del viaggio nella lingua della pagina, se le tappe non ne hanno uno. */
  paese: string
  auto: boolean
  cina: boolean
}) {
  const lingua = await linguaCorrente()
  const t = TP[lingua]
  const primo = luoghi[0]
  const nazione = primo?.paese || paese
  const conPaese = (l: LuogoDaPrenotare) => (l.paese && l.paese !== l.nome ? `${l.nome}, ${l.paese}` : l.nome)

  const azioni: { icona: typeof BedDouble; testo: string; nota: string; link: LinkPartner }[] = []
  if (primo) azioni.push({ icona: BedDouble, testo: t.dormire(primo.nome), nota: 'Booking', link: prenota.hotel(conPaese(primo), lingua) })
  if (nazione || primo) {
    const dove = nazione || primo.nome
    azioni.push({ icona: Ticket, testo: t.tour(dove), nota: 'GetYourGuide', link: prenota.tour(dove, lingua) })
  }
  if (auto) azioni.push({ icona: Car, testo: t.auto, nota: 'DiscoverCars', link: prenota.auto(lingua) })
  else if (cina) azioni.push({ icona: TrainFront, testo: t.treni, nota: 'Trip.com', link: prenota.treniCina(lingua) })
  else azioni.push({ icona: Smartphone, testo: t.esim, nota: 'Airalo', link: prenota.esim(lingua) })
  azioni.push({ icona: ShieldCheck, testo: t.assicurazione, nota: 'Heymondo', link: prenota.assicurazione(lingua) })

  return (
    <section id="prenota" aria-labelledby="prenota-titolo" className="scroll-mt-28 border-2 border-ink bg-cream p-5 sm:p-6">
      <h2 id="prenota-titolo" className="font-display text-xl text-ink sm:text-2xl">
        {t.titolo}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-stone">{t.lead}</p>
      <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
        {azioni.map(({ icona: Icona, testo, nota, link }) => (
          <li key={link.href} className="flex min-w-0">
            <a
              href={link.href}
              target="_blank"
              rel={link.rel}
              className="group flex min-h-14 w-full items-center gap-3 border border-ink/20 bg-white px-3.5 py-2 text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosso focus-visible:ring-offset-1"
            >
              <Icona size={18} aria-hidden="true" className="shrink-0 text-rosso" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-snug group-hover:text-rosso">{testo}</span>
                <span className="block text-xs text-stone">{nota}</span>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-stone group-hover:text-rosso" />
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#organizza"
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-rosso underline decoration-rosso/40 underline-offset-4 hover:decoration-rosso"
      >
        {t.tutti(luoghi.length)}
        <ArrowDown size={15} aria-hidden="true" />
      </a>
      <AvvisoAffiliati link={azioni.map((a) => a.link)} lingua={lingua} className="mt-1" />
    </section>
  )
}
