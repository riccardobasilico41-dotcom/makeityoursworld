import type { ContattoGuida, FonteGuida, SezioneTesto } from '@/content/guide/types'

/**
 * Country blocks shared by the English translations of the Italian guides (Rome, Florence,
 * Venice, Milan and the lakes, Naples, Turin, the great cities, the Amalfi Coast and islands,
 * Sardinia, the ski week). The Italian originals do not need them: they are written for
 * readers who live in Italy. Here a reader from abroad gets the basics that every Italian
 * already knows: emergency numbers, regional train tickets, ZTL, «coperto», tourist tax,
 * strikes. Each guide copies the blocks in (spread), so the PDF stands on its own.
 *
 * Regional train rules checked on trenitalia.com on 10 Dec 2026.
 */

export const fontiItalia: FonteGuida[] = [
  { id: 'it-nue', titolo: 'Single European emergency number 112 in Italy (Ministry of the Interior)', url: 'https://www.112.gov.it/' },
  { id: 'it-regionali', titolo: 'Trenitalia, travelling on regional trains (validation and validity)', url: 'https://www.trenitalia.com/en/information/travelling-on-regional-trains.html' },
  { id: 'it-scioperi', titolo: 'Italian Ministry of Transport, strike calendar', url: 'https://scioperi.mit.gov.it' },
]

/** Replaces the embassy card: the guides are set in Italy. */
export const ambasciataItalia: ContattoGuida[] = [
  {
    nome: 'Not needed for Italian citizens: you are in Italy',
    cosa: 'Lost or stolen documents: report to the Police or Carabinieri (also via 112); Italian citizens get a new identity card from their municipality. Visitors from abroad: report the loss, then contact your own country\'s embassy or consulate in Italy for an emergency passport',
    stato: 'ufficiale',
    fonti: ['it-nue'],
  },
]

/** «Before you go» section for readers from abroad; it goes after the guide's own sections. */
export const regoleItalia: SezioneTesto = {
  titolo: 'Italy: the rules every Italian knows',
  righe: [
    { voce: 'Emergencies', valore: '112 is the single emergency number. Where the single-number service is active it routes the call to police, Carabinieri, fire brigade and ambulance; where it is not yet active, 112 is answered by the Carabinieri and the old numbers still work: 118 ambulance, 113 police, 115 fire brigade. The emergencies page of this guide says which applies here.', fonti: ['it-nue'] },
    { voce: 'Regional trains', valore: 'Paper tickets for regional trains carry no train or time: validate them in the machine at the station before boarding, then the journey must be completed within four hours. Digital regional tickets bought for a specific train are validated automatically. High-speed tickets (Frecce, Italo) are for a named train and seat and need no validation. Without a valid ticket the conductor charges a fine on board.', fonti: ['it-regionali'] },
    { voce: 'ZTL (limited traffic zones)', valore: 'Most historic centres are ZTL: cameras at the gates photograph every plate, and a sign reading «Varco attivo» means you may not drive in. The fine reaches you months later through the car rental company, which adds its own fee. If your hotel is inside a ZTL, ask it to register your plate.' },
    { voce: 'Coperto and service', valore: 'Many restaurants add a «coperto», a cover charge per person for bread and the table; some add «servizio» instead. Both are legal if written on the menu. Tipping is not expected: rounding up or leaving a few euros for good service is enough.' },
    { voce: 'Tourist tax', valore: 'Most cities and resorts charge a tourist tax («imposta» or «contributo di soggiorno») per person per night. The accommodation collects it, often at check-in, and it is usually not included in the price shown on booking sites.' },
    { voce: 'Strikes', valore: 'Train, bus and ferry strikes are announced in advance: check the calendar on scioperi.mit.gov.it before you travel. Some services are guaranteed even on strike days.', fonti: ['it-scioperi'] },
  ],
}
