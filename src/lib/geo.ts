import type { Destinazione, Esperienza, Paese, TripMeta } from './types'
import type { Lingua } from './i18n/config'
import * as EN from '@/content/i18n/en/indice'
import * as ES from '@/content/i18n/es/indice'
import { messico } from '@/content/paesi/messico'
import { destinazioniMessico } from '@/content/destinazioni/messico'
import { esperienzeMessico } from '@/content/esperienze/messico'
import { esperienzeMaldive } from '@/content/esperienze/maldive'
import { esperienzeFilippine } from '@/content/esperienze/filippine'
import { esperienzeCanada } from '@/content/esperienze/canada'
import { esperienzeCalifornia } from '@/content/esperienze/california'
import { esperienzeBrasile } from '@/content/esperienze/brasile'
import { esperienzeMontenegro } from '@/content/esperienze/montenegro'
import { esperienzeCroazia } from '@/content/esperienze/croazia'
import { esperienzeIrlandaDelNord } from '@/content/esperienze/irlanda-del-nord'
import { esperienzeIrlanda } from '@/content/esperienze/irlanda'
import { esperienzeScozia } from '@/content/esperienze/scozia'
import { esperienzeInghilterra } from '@/content/esperienze/inghilterra'
import { esperienzeTurchia } from '@/content/esperienze/turchia'
import { esperienzeEgitto } from '@/content/esperienze/egitto'
import { esperienzeIndia } from '@/content/esperienze/india'
import { messicoBeachLifeMeta } from '@/content/viaggi-dati/messico-beach-life'
import { norvegia } from '@/content/paesi/norvegia'
import { destinazioniNorvegia } from '@/content/destinazioni/norvegia'
import { esperienzeNorvegia } from '@/content/esperienze/norvegia'
import { lofotenEstate2025Meta } from '@/content/viaggi-dati/lofoten-estate-2025'
import { islanda } from '@/content/paesi/islanda'
import { destinazioniIslanda } from '@/content/destinazioni/islanda'
import { esperienzeIslanda } from '@/content/esperienze/islanda'
import { islanda2023Meta } from '@/content/viaggi-dati/islanda-2023'
import { svezia } from '@/content/paesi/svezia'
import { destinazioniSvezia } from '@/content/destinazioni/svezia'
import { esperienzeSvezia } from '@/content/esperienze/svezia'
import { lapponiaSvedeseAbiskoMeta } from '@/content/viaggi-dati/lapponia-svedese-abisko'
import { tromsoMeta } from '@/content/viaggi-dati/tromso'
import { giordania } from '@/content/paesi/giordania'
import { destinazioniGiordania } from '@/content/destinazioni/giordania'
import { esperienzeGiordania } from '@/content/esperienze/giordania'
import { giordania360Meta } from '@/content/viaggi-dati/giordania-360'
import { sriLanka } from '@/content/paesi/sri-lanka'
import { destinazioniSriLanka } from '@/content/destinazioni/sri-lanka'
import { esperienzeSriLanka } from '@/content/esperienze/sri-lanka'
import { sriLanka2023Meta } from '@/content/viaggi-dati/sri-lanka-2023'
import { giappone } from '@/content/paesi/giappone'
import { destinazioniGiappone } from '@/content/destinazioni/giappone'
import { esperienzeGiappone } from '@/content/esperienze/giappone'
import { giappone360Meta } from '@/content/viaggi-dati/giappone-360'
import { thailandia } from '@/content/paesi/thailandia'
import { destinazioniThailandia } from '@/content/destinazioni/thailandia'
import { esperienzeThailandia } from '@/content/esperienze/thailandia'
import { thailandiaMeta } from '@/content/viaggi-dati/thailandia'
import { marocco } from '@/content/paesi/marocco'
import { destinazioniMarocco } from '@/content/destinazioni/marocco'
import { esperienzeMarocco } from '@/content/esperienze/marocco'
import { marocco360Meta } from '@/content/viaggi-dati/marocco-360'
import { newYork } from '@/content/paesi/new-york'
import { destinazioniNewYork } from '@/content/destinazioni/new-york'
import { esperienzeNewYork } from '@/content/esperienze/new-york'
import { newYork360Meta } from '@/content/viaggi-dati/new-york-360'
import { florida } from '@/content/paesi/florida'
import { destinazioniFlorida } from '@/content/destinazioni/florida'
import { esperienzeFlorida } from '@/content/esperienze/florida'
import { florida360Meta } from '@/content/viaggi-dati/florida-360'
import { transilvania } from '@/content/paesi/transilvania'
import { destinazioniTransilvania } from '@/content/destinazioni/transilvania'
import { esperienzeTransilvania } from '@/content/esperienze/transilvania'
import { transilvaniaExpressMeta } from '@/content/viaggi-dati/transilvania-express'
import { bulgaria } from '@/content/paesi/bulgaria'
import { destinazioniBulgaria } from '@/content/destinazioni/bulgaria'
import { esperienzeBulgaria } from '@/content/esperienze/bulgaria'
import { bulgariaBanskoRilaMeta } from '@/content/viaggi-dati/bulgaria-bansko-rila'
import { costaRica } from '@/content/paesi/costa-rica'
import { destinazioniCostaRica } from '@/content/destinazioni/costa-rica'
import { esperienzeCostaRica } from '@/content/esperienze/costa-rica'
import { costaRica360Meta } from '@/content/viaggi-dati/costa-rica-360'
import { indonesia } from '@/content/paesi/indonesia'
import { destinazioniIndonesia } from '@/content/destinazioni/indonesia'
import { esperienzeIndonesia } from '@/content/esperienze/indonesia'
import { guatemala } from '@/content/paesi/guatemala'
import { destinazioniGuatemala } from '@/content/destinazioni/guatemala'
import { esperienzeGuatemala } from '@/content/esperienze/guatemala'
import { belize } from '@/content/paesi/belize'
import { destinazioniBelize } from '@/content/destinazioni/belize'
import { esperienzeBelize } from '@/content/esperienze/belize'
import { panama } from '@/content/paesi/panama'
import { destinazioniPanama } from '@/content/destinazioni/panama'
import { esperienzePanama } from '@/content/esperienze/panama'
import { peru } from '@/content/paesi/peru'
import { destinazioniPeru } from '@/content/destinazioni/peru'
import { esperienzePeru } from '@/content/esperienze/peru'
import { italia } from '@/content/paesi/italia'
import { destinazioniItalia } from '@/content/destinazioni/italia'
import { esperienzeItalia } from '@/content/esperienze/italia'
import { dolomitiRoadtripMeta } from '@/content/viaggi-dati/dolomiti-roadtrip'
import { settimanaBiancaMeta } from '@/content/viaggi-dati/settimana-bianca'
import { grandiCittaItaliaMeta } from '@/content/viaggi-dati/grandi-citta-italia'
import { siciliaItinerarioMeta } from '@/content/viaggi-dati/sicilia-itinerario'
import { rotteDeiViniMeta } from '@/content/viaggi-dati/rotte-dei-vini-itinerario'
import { roma4GiorniMeta } from '@/content/viaggi-dati/roma-4-giorni'
import { firenze3GiorniMeta } from '@/content/viaggi-dati/firenze-3-giorni'
import { milanoEILaghiMeta } from '@/content/viaggi-dati/milano-e-i-laghi'
import { venezia3GiorniMeta } from '@/content/viaggi-dati/venezia-3-giorni'
import { torino2GiorniMeta } from '@/content/viaggi-dati/torino-2-giorni'
import { napoli3GiorniMeta } from '@/content/viaggi-dati/napoli-3-giorni'
import { costieraEIsoleMeta } from '@/content/viaggi-dati/costiera-e-isole'
import { eolieInVelaMeta } from '@/content/viaggi-dati/eolie-in-vela'
import { siciliaCompletaMeta } from '@/content/viaggi-dati/sicilia-completa'
import { sardegnaDueAnimeMeta } from '@/content/viaggi-dati/sardegna-due-anime'
import { isoleSicilianeMeta } from '@/content/viaggi-dati/isole-siciliane'
import { francia } from '@/content/paesi/francia'
import { destinazioniFrancia } from '@/content/destinazioni/francia'
import { esperienzeFrancia } from '@/content/esperienze/francia'
import { costaAzzurraMeta } from '@/content/viaggi-dati/costa-azzurra'
import { parigi5GiorniMeta } from '@/content/viaggi-dati/parigi-5-giorni'
import { normandiaBretagnaMeta } from '@/content/viaggi-dati/normandia-bretagna'
import { castelliLoiraMeta } from '@/content/viaggi-dati/castelli-loira'
import { bordeauxEVignetiMeta } from '@/content/viaggi-dati/bordeaux-e-vigneti'
import { rotteDeiViniFranciaMeta } from '@/content/viaggi-dati/rotte-dei-vini-francia'
import { provenzaCamargueMeta } from '@/content/viaggi-dati/provenza-camargue'
import { settimanaBiancaFranciaMeta } from '@/content/viaggi-dati/settimana-bianca-francia'
import { tourDuMontBlancMeta } from '@/content/viaggi-dati/tour-du-mont-blanc'
import { emiratiArabiUniti } from '@/content/paesi/emirati-arabi-uniti'
import { destinazioniEmiratiArabiUniti } from '@/content/destinazioni/emirati-arabi-uniti'
import { esperienzeEmiratiArabiUniti } from '@/content/esperienze/emirati-arabi-uniti'
import { stopoverGolfoMeta } from '@/content/viaggi-dati/stopover-golfo'
import { qatar } from '@/content/paesi/qatar'
import { destinazioniQatar } from '@/content/destinazioni/qatar'
import { esperienzeQatar } from '@/content/esperienze/qatar'
import { arabiaSaudita } from '@/content/paesi/arabia-saudita'
import { destinazioniArabiaSaudita } from '@/content/destinazioni/arabia-saudita'
import { esperienzeArabiaSaudita } from '@/content/esperienze/arabia-saudita'
import { arabiaSauditaItinerarioMeta } from '@/content/viaggi-dati/arabia-saudita-itinerario'
import { malesia } from '@/content/paesi/malesia'
import { destinazioniMalesia } from '@/content/destinazioni/malesia'
import { esperienzeMalesia } from '@/content/esperienze/malesia'
import { malesiaSingaporeMeta } from '@/content/viaggi-dati/malesia-singapore'
import { borneo } from '@/content/paesi/borneo'
import { destinazioniBorneo } from '@/content/destinazioni/borneo'
import { esperienzeBorneo } from '@/content/esperienze/borneo'
import { borneoItinerarioMeta } from '@/content/viaggi-dati/borneo-itinerario'
import { singapore } from '@/content/paesi/singapore'
import { destinazioniSingapore } from '@/content/destinazioni/singapore'
import { esperienzeSingapore } from '@/content/esperienze/singapore'
import { coreaDelSud } from '@/content/paesi/corea-del-sud'
import { destinazioniCoreaDelSud } from '@/content/destinazioni/corea-del-sud'
import { esperienzeCoreaDelSud } from '@/content/esperienze/corea-del-sud'
import { coreaDelSudItinerarioMeta } from '@/content/viaggi-dati/corea-del-sud-itinerario'
import { cina } from '@/content/paesi/cina'
import { destinazioniCina } from '@/content/destinazioni/cina'
import { esperienzeCina } from '@/content/esperienze/cina'
import { cinaClassicaMeta } from '@/content/viaggi-dati/cina-classica'
import { cinaPaesaggiMeta } from '@/content/viaggi-dati/cina-paesaggi'
import { bolivia } from '@/content/paesi/bolivia'
import { destinazioniBolivia } from '@/content/destinazioni/bolivia'
import { esperienzeBolivia } from '@/content/esperienze/bolivia'
import { boliviaItinerarioMeta } from '@/content/viaggi-dati/bolivia-itinerario'
import { indonesiaItinerarioMeta } from '@/content/viaggi-dati/indonesia-itinerario'
import { peruItinerarioMeta } from '@/content/viaggi-dati/peru-itinerario'
import { centroAmericaItinerarioMeta } from '@/content/viaggi-dati/centro-america-itinerario'
import { polonia } from '@/content/paesi/polonia'
import { destinazioniPolonia } from '@/content/destinazioni/polonia'
import { esperienzePolonia } from '@/content/esperienze/polonia'
import { cracoviaWeekendMeta } from '@/content/viaggi-dati/cracovia-weekend'
import { svizzera } from '@/content/paesi/svizzera'
import { destinazioniSvizzera } from '@/content/destinazioni/svizzera'
import { esperienzeSvizzera } from '@/content/esperienze/svizzera'
import { svizzeraAlpiVanMeta } from '@/content/viaggi-dati/svizzera-alpi-van'
import { paesiBassi } from '@/content/paesi/paesi-bassi'
import { destinazioniPaesiBassi } from '@/content/destinazioni/paesi-bassi'
import { esperienzePaesiBassi } from '@/content/esperienze/paesi-bassi'
import { amsterdamWeekendMeta } from '@/content/viaggi-dati/amsterdam-weekend'
import { portogallo } from '@/content/paesi/portogallo'
import { destinazioniPortogallo } from '@/content/destinazioni/portogallo'
import { esperienzePortogallo } from '@/content/esperienze/portogallo'
import { lisbonaWeekendMeta } from '@/content/viaggi-dati/lisbona-weekend'
import { repubblicaCeca } from '@/content/paesi/repubblica-ceca'
import { destinazioniRepubblicaCeca } from '@/content/destinazioni/repubblica-ceca'
import { esperienzeRepubblicaCeca } from '@/content/esperienze/repubblica-ceca'
import { pragaWeekendMeta } from '@/content/viaggi-dati/praga-weekend'
import { austria } from '@/content/paesi/austria'
import { destinazioniAustria } from '@/content/destinazioni/austria'
import { esperienzeAustria } from '@/content/esperienze/austria'
import { viennaWeekendMeta } from '@/content/viaggi-dati/vienna-weekend'
import { ungheria } from '@/content/paesi/ungheria'
import { destinazioniUngheria } from '@/content/destinazioni/ungheria'
import { esperienzeUngheria } from '@/content/esperienze/ungheria'
import { budapestWeekendMeta } from '@/content/viaggi-dati/budapest-weekend'
import { germania } from '@/content/paesi/germania'
import { destinazioniGermania } from '@/content/destinazioni/germania'
import { esperienzeGermania } from '@/content/esperienze/germania'
import { berlinoWeekendMeta } from '@/content/viaggi-dati/berlino-weekend'
import { danimarca } from '@/content/paesi/danimarca'
import { destinazioniDanimarca } from '@/content/destinazioni/danimarca'
import { esperienzeDanimarca } from '@/content/esperienze/danimarca'
import { capitaliNordicheMeta } from '@/content/viaggi-dati/capitali-nordiche'
import { lituania } from '@/content/paesi/lituania'
import { destinazioniLituania } from '@/content/destinazioni/lituania'
import { esperienzeLituania } from '@/content/esperienze/lituania'
import { lettonia } from '@/content/paesi/lettonia'
import { destinazioniLettonia } from '@/content/destinazioni/lettonia'
import { esperienzeLettonia } from '@/content/esperienze/lettonia'
import { estonia } from '@/content/paesi/estonia'
import { destinazioniEstonia } from '@/content/destinazioni/estonia'
import { esperienzeEstonia } from '@/content/esperienze/estonia'
import { capitaliBalticheMeta } from '@/content/viaggi-dati/capitali-baltiche'
import { spagna } from '@/content/paesi/spagna'
import { destinazioniSpagna } from '@/content/destinazioni/spagna'
import { esperienzeSpagna } from '@/content/esperienze/spagna'
import { andalusiaItinerarioMeta } from '@/content/viaggi-dati/andalusia-itinerario'
import { spagnaNordItinerarioMeta } from '@/content/viaggi-dati/spagna-nord-itinerario'
import { baleariItinerarioMeta } from '@/content/viaggi-dati/baleari-itinerario'
import { canarieItinerarioMeta } from '@/content/viaggi-dati/canarie-itinerario'
import { getViaggioBySlug, type Viaggio } from './viaggi'
import { egitto } from '@/content/paesi/egitto'
import { turchia } from '@/content/paesi/turchia'
import { filippine } from '@/content/paesi/filippine'
import { california } from '@/content/paesi/california'
import { brasile } from '@/content/paesi/brasile'
import { croazia } from '@/content/paesi/croazia'
import { india } from '@/content/paesi/india'
import { maldive } from '@/content/paesi/maldive'
import { montenegro } from '@/content/paesi/montenegro'
import { canada } from '@/content/paesi/canada'
import { destinazioniEgitto } from '@/content/destinazioni/egitto'
import { destinazioniTurchia } from '@/content/destinazioni/turchia'
import { destinazioniFilippine } from '@/content/destinazioni/filippine'
import { destinazioniCalifornia } from '@/content/destinazioni/california'
import { destinazioniBrasile } from '@/content/destinazioni/brasile'
import { destinazioniCroazia } from '@/content/destinazioni/croazia'
import { destinazioniIndia } from '@/content/destinazioni/india'
import { destinazioniMaldive } from '@/content/destinazioni/maldive'
import { destinazioniMontenegro } from '@/content/destinazioni/montenegro'
import { destinazioniCanada } from '@/content/destinazioni/canada'
import { tanzania } from '@/content/paesi/tanzania'
import { destinazioniTanzania } from '@/content/destinazioni/tanzania'
import { esperienzeTanzania } from '@/content/esperienze/tanzania'
import { destinazioniMessicoCentroBaja } from '@/content/destinazioni/messico-centro-baja'
import { messicoDiaDeLosMuertosMeta } from '@/content/viaggi-dati/messico-dia-de-los-muertos'
import { messicoCdmxBajaCaliforniaMeta } from '@/content/viaggi-dati/messico-cdmx-baja-california'
import { brasileItinerarioMeta } from '@/content/viaggi-dati/brasile-itinerario'
import { croaziaItinerarioMeta } from '@/content/viaggi-dati/croazia-itinerario'
import { montenegroItinerarioMeta } from '@/content/viaggi-dati/montenegro-itinerario'
import { egittoMareLuxorCairoMeta } from '@/content/viaggi-dati/egitto-mare-luxor-cairo'
import { egittoCompletoMeta } from '@/content/viaggi-dati/egitto-completo'
import { turchiaItinerarioMeta } from '@/content/viaggi-dati/turchia-itinerario'
import { filippineItinerarioMeta } from '@/content/viaggi-dati/filippine-itinerario'
import { californiaRoadTripMeta } from '@/content/viaggi-dati/california-road-trip'
import { indiaRajasthan10GiorniMeta } from '@/content/viaggi-dati/india-rajasthan-10-giorni'
import { indiaRajasthanVaranasiMeta } from '@/content/viaggi-dati/india-rajasthan-varanasi'
import { indiaSudTajMahalMeta } from '@/content/viaggi-dati/india-sud-taj-mahal'
import { maldiveGuidaMeta } from '@/content/viaggi-dati/maldive-guida'
import { canadaItinerarioMeta } from '@/content/viaggi-dati/canada-itinerario'
import { giavaBaliGiliMeta } from '@/content/viaggi-dati/giava-bali-gili'
import { sumatraMentawaiMeta } from '@/content/viaggi-dati/sumatra-mentawai'
import { peruDueSettimaneMeta } from '@/content/viaggi-dati/peru-due-settimane'
import { baliNusaKomodoMeta } from '@/content/viaggi-dati/bali-nusa-komodo'
import { baliSulawesiRajaAmpatMeta } from '@/content/viaggi-dati/bali-sulawesi-raja-ampat'
import { indonesiaIsolaPerIsolaMeta } from '@/content/viaggi-dati/indonesia-isola-per-isola'
import { maroccoCittaImperialiMeta } from '@/content/viaggi-dati/marocco-citta-imperiali'
import { thailandiaNordMeta } from '@/content/viaggi-dati/thailandia-nord'
import { classicJapanMeta } from '@/content/viaggi-dati/classic-japan'
import { okinawaEstateMeta } from '@/content/viaggi-dati/okinawa-estate'
import { hokkaidoSciGiapponeMeta } from '@/content/viaggi-dati/hokkaido-sci-giappone'
import { messicoYucatanCompletoMeta } from '@/content/viaggi-dati/messico-yucatan-completo'
import { inghilterra } from '@/content/paesi/inghilterra'
import { destinazioniInghilterra } from '@/content/destinazioni/inghilterra'
import { scozia } from '@/content/paesi/scozia'
import { destinazioniScozia } from '@/content/destinazioni/scozia'
import { irlanda } from '@/content/paesi/irlanda'
import { destinazioniIrlanda } from '@/content/destinazioni/irlanda'
import { irlandaDelNord } from '@/content/paesi/irlanda-del-nord'
import { destinazioniIrlandaDelNord } from '@/content/destinazioni/irlanda-del-nord'
import { londraCotswoldsMeta } from '@/content/viaggi-dati/londra-cotswolds'
import { scoziaHighlandsDistillerieMeta } from '@/content/viaggi-dati/scozia-highlands-distillerie'
import { irlandaDueIrlandeMeta } from '@/content/viaggi-dati/irlanda-due-irlande'
import { manchesterLiverpoolPremierLeagueMeta } from '@/content/viaggi-dati/manchester-liverpool-premier-league'
import { brightonSevenSistersMeta } from '@/content/viaggi-dati/brighton-seven-sisters'
import { messicoIslandHoppingMeta } from '@/content/viaggi-dati/messico-island-hopping'

// Registro dei Paesi disponibili. Aggiungere un nuovo Paese = aggiungere una
// riga qui più i relativi file in src/content/{paesi,destinazioni,esperienze}.
const PAESI: Paese[] = [italia, messico, norvegia, islanda, svezia, giordania, sriLanka, giappone, thailandia, marocco, newYork, florida, transilvania, bulgaria, costaRica, indonesia, guatemala, belize, panama, peru, bolivia, cina, coreaDelSud, malesia, borneo, singapore, emiratiArabiUniti, qatar, arabiaSaudita, francia, polonia, svizzera, paesiBassi, portogallo, repubblicaCeca, austria, ungheria, germania, lituania, lettonia, estonia, danimarca, spagna, egitto, turchia, filippine, california, brasile, croazia, india, maldive, montenegro, canada, tanzania, inghilterra, scozia, irlanda, irlandaDelNord]
const DESTINAZIONI: Destinazione[] = [...destinazioniMessico, ...destinazioniNorvegia, ...destinazioniIslanda, ...destinazioniSvezia, ...destinazioniGiordania, ...destinazioniSriLanka, ...destinazioniGiappone, ...destinazioniThailandia, ...destinazioniMarocco, ...destinazioniNewYork, ...destinazioniFlorida, ...destinazioniTransilvania, ...destinazioniBulgaria, ...destinazioniCostaRica, ...destinazioniIndonesia, ...destinazioniGuatemala, ...destinazioniBelize, ...destinazioniPanama, ...destinazioniPeru, ...destinazioniBolivia, ...destinazioniCina, ...destinazioniCoreaDelSud, ...destinazioniMalesia, ...destinazioniBorneo, ...destinazioniSingapore, ...destinazioniEmiratiArabiUniti, ...destinazioniQatar, ...destinazioniArabiaSaudita, ...destinazioniItalia, ...destinazioniFrancia, ...destinazioniPolonia, ...destinazioniSvizzera, ...destinazioniPaesiBassi, ...destinazioniPortogallo, ...destinazioniRepubblicaCeca, ...destinazioniAustria, ...destinazioniUngheria, ...destinazioniGermania, ...destinazioniLituania, ...destinazioniLettonia, ...destinazioniEstonia, ...destinazioniDanimarca, ...destinazioniSpagna, ...destinazioniEgitto, ...destinazioniTurchia, ...destinazioniFilippine, ...destinazioniCalifornia, ...destinazioniBrasile, ...destinazioniCroazia, ...destinazioniIndia, ...destinazioniMaldive, ...destinazioniMontenegro, ...destinazioniMessicoCentroBaja, ...destinazioniCanada, ...destinazioniTanzania, ...destinazioniInghilterra, ...destinazioniScozia, ...destinazioniIrlanda, ...destinazioniIrlandaDelNord]
const ESPERIENZE: Esperienza[] = [...esperienzeMessico, ...esperienzeNorvegia, ...esperienzeIslanda, ...esperienzeSvezia, ...esperienzeGiordania, ...esperienzeSriLanka, ...esperienzeGiappone, ...esperienzeThailandia, ...esperienzeMarocco, ...esperienzeNewYork, ...esperienzeFlorida, ...esperienzeTransilvania, ...esperienzeBulgaria, ...esperienzeCostaRica, ...esperienzeIndonesia, ...esperienzeGuatemala, ...esperienzeBelize, ...esperienzePanama, ...esperienzePeru, ...esperienzeBolivia, ...esperienzeCina, ...esperienzeCoreaDelSud, ...esperienzeMalesia, ...esperienzeBorneo, ...esperienzeSingapore, ...esperienzeEmiratiArabiUniti, ...esperienzeQatar, ...esperienzeArabiaSaudita, ...esperienzeItalia, ...esperienzeFrancia, ...esperienzePolonia, ...esperienzeSvizzera, ...esperienzePaesiBassi, ...esperienzePortogallo, ...esperienzeRepubblicaCeca, ...esperienzeAustria, ...esperienzeUngheria, ...esperienzeGermania, ...esperienzeLituania, ...esperienzeLettonia, ...esperienzeEstonia, ...esperienzeDanimarca, ...esperienzeSpagna, ...esperienzeTanzania, ...esperienzeIndia, ...esperienzeEgitto, ...esperienzeTurchia, ...esperienzeInghilterra, ...esperienzeScozia, ...esperienzeIrlanda, ...esperienzeIrlandaDelNord, ...esperienzeCroazia, ...esperienzeMontenegro, ...esperienzeBrasile, ...esperienzeCalifornia, ...esperienzeCanada, ...esperienzeFilippine, ...esperienzeMaldive]

const TRIP_META: TripMeta[] = [
  messicoBeachLifeMeta,
  lofotenEstate2025Meta,
  islanda2023Meta,
  lapponiaSvedeseAbiskoMeta,
  tromsoMeta,
  giordania360Meta,
  sriLanka2023Meta,
  giappone360Meta,
  thailandiaMeta,
  marocco360Meta,
  newYork360Meta,
  florida360Meta,
  transilvaniaExpressMeta,
  bulgariaBanskoRilaMeta,
  costaRica360Meta,
  cinaClassicaMeta,
  cinaPaesaggiMeta,
  boliviaItinerarioMeta,
  indonesiaItinerarioMeta,
  peruItinerarioMeta,
  centroAmericaItinerarioMeta,
  coreaDelSudItinerarioMeta,
  malesiaSingaporeMeta,
  borneoItinerarioMeta,
  stopoverGolfoMeta,
  arabiaSauditaItinerarioMeta,
  dolomitiRoadtripMeta,
  settimanaBiancaMeta,
  grandiCittaItaliaMeta,
  siciliaItinerarioMeta,
  rotteDeiViniMeta,
  roma4GiorniMeta,
  firenze3GiorniMeta,
  milanoEILaghiMeta,
  venezia3GiorniMeta,
  torino2GiorniMeta,
  napoli3GiorniMeta,
  costieraEIsoleMeta,
  eolieInVelaMeta,
  siciliaCompletaMeta,
  sardegnaDueAnimeMeta,
  isoleSicilianeMeta,
  costaAzzurraMeta,
  parigi5GiorniMeta,
  normandiaBretagnaMeta,
  castelliLoiraMeta,
  bordeauxEVignetiMeta,
  rotteDeiViniFranciaMeta,
  provenzaCamargueMeta,
  settimanaBiancaFranciaMeta,
  tourDuMontBlancMeta,
  cracoviaWeekendMeta,
  svizzeraAlpiVanMeta,
  amsterdamWeekendMeta,
  lisbonaWeekendMeta,
  pragaWeekendMeta,
  viennaWeekendMeta,
  budapestWeekendMeta,
  berlinoWeekendMeta,
  capitaliBalticheMeta,
  capitaliNordicheMeta,
  andalusiaItinerarioMeta,
  spagnaNordItinerarioMeta,
  baleariItinerarioMeta,
  canarieItinerarioMeta,
  messicoDiaDeLosMuertosMeta,
  messicoCdmxBajaCaliforniaMeta,
  brasileItinerarioMeta,
  croaziaItinerarioMeta,
  montenegroItinerarioMeta,
  egittoMareLuxorCairoMeta,
  egittoCompletoMeta,
  turchiaItinerarioMeta,
  filippineItinerarioMeta,
  californiaRoadTripMeta,
  indiaRajasthan10GiorniMeta,
  indiaRajasthanVaranasiMeta,
  indiaSudTajMahalMeta,
  maldiveGuidaMeta,
  canadaItinerarioMeta,
  giavaBaliGiliMeta,
  sumatraMentawaiMeta,
  peruDueSettimaneMeta,
  baliNusaKomodoMeta,
  baliSulawesiRajaAmpatMeta,
  indonesiaIsolaPerIsolaMeta,
  maroccoCittaImperialiMeta,
  thailandiaNordMeta,
  classicJapanMeta,
  okinawaEstateMeta,
  hokkaidoSciGiapponeMeta,
  messicoYucatanCompletoMeta,
  londraCotswoldsMeta,
  scoziaHighlandsDistillerieMeta,
  irlandaDueIrlandeMeta,
  manchesterLiverpoolPremierLeagueMeta,
  brightonSevenSistersMeta,
  messicoIslandHoppingMeta,
]

// Le schede dati dei viaggi contengono appunti di lavoro ("(da confermare quale)",
// "Diversi dettagli … sono ancora da confermare con foto/ricordi"): restano nei file
// per chi ci lavora, ma non arrivano al lettore.
const NOTA_LAVORO = /(da confermare|da ricordare|da completare|da recuperare|con foto\/ricordi)/i
function pulisci<T>(v: T): T {
  if (typeof v === 'string') {
    if (/^\s*(da completare|da confermare|da ricordare|da recuperare)\b/i.test(v)) return '' as T
    return v
      .replace(/\s*\((?:[^()]*?)(?:da confermare|da ricordare|da completare|da recuperare)(?:[^()]*?)\)/gi, '')
      .trim() as T
  }
  if (Array.isArray(v)) {
    return v.filter((x) => !(typeof x === 'string' && NOTA_LAVORO.test(x))).map(pulisci) as T
  }
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pulisci(x)])) as T
  }
  return v
}

// --- Lingue ---
// I contenuti tradotti (src/content/i18n/<lingua>/…, vedi tools/indice-i18n.py) si
// sovrappongono a quelli italiani voce per voce: quello che non è tradotto resta in
// italiano. Slug, immagini, coordinate e collegamenti vengono sempre dall'italiano,
// così le traduzioni non possono rompere foto o link.

function sovrapponi<T extends object>(it: T[], tr: T[], chiave: (x: T) => string, tecnici: (keyof T)[]): T[] {
  if (tr.length === 0) return it
  const mappa = new Map(tr.map((x) => [chiave(x), x]))
  return it.map((x) => {
    const t = mappa.get(chiave(x))
    if (!t) return x
    const r = { ...x, ...t }
    for (const k of tecnici) r[k] = x[k]
    return r
  })
}

/** Nei dati dei viaggi anche tappe e giorni hanno parti tecniche (coordinate, foto, destinazione): per posizione. */
function sovrapponiMeta(it: TripMeta, t: TripMeta): TripMeta {
  return {
    ...it,
    ...t,
    tripSlug: it.tripSlug,
    paeseSlug: it.paeseSlug,
    // `stile` è una chiave (filtri, etichette): si traduce solo a schermo, vedi i18n/etichette.ts
    stile: it.stile,
    // chiave, non testo: vale quella italiana
    compagnia: it.compagnia,
    unitaGiorniLabel: it.unitaGiorniLabel,
    tappeMappa: it.tappeMappa.map((tp, i) => ({ ...tp, nome: t.tappeMappa?.[i]?.nome ?? tp.nome })),
    giorni: it.giorni.map((g, i) => {
      const gt = t.giorni?.[i]
      return gt ? { ...g, ...gt, intensita: g.intensita, destinazioneSlug: g.destinazioneSlug, immagine: g.immagine, statoPernottamento: g.statoPernottamento, imageAlt: gt.imageAlt ?? g.imageAlt } : g
    }),
  }
}

type Registro = { paesi: Paese[]; destinazioni: Destinazione[]; esperienze: Esperienza[]; tripMeta: TripMeta[] }
const REGISTRI: Partial<Record<Lingua, Registro>> = {
  it: { paesi: PAESI, destinazioni: DESTINAZIONI, esperienze: ESPERIENZE, tripMeta: TRIP_META },
}

function registro(lingua: Lingua): Registro {
  const pronto = REGISTRI[lingua]
  if (pronto) return pronto
  const tr = lingua === 'en' ? EN : ES
  const metaTr = new Map(tr.tripMeta.map((m) => [m.tripSlug, m]))
  const r: Registro = {
    paesi: sovrapponi(PAESI, tr.paesi, (p) => p.slug, ['slug', 'continente', 'tipo', 'heroImage', 'tripPrincipaleSlug']),
    destinazioni: sovrapponi(DESTINAZIONI, tr.destinazioni, (d) => `${d.paeseSlug}/${d.slug}`, ['slug', 'paeseSlug', 'ordine', 'immagine', 'tripSlugs', 'esperienzeSlugs', 'visitataPersonalmente', 'tipologia']),
    esperienze: sovrapponi(ESPERIENZE, tr.esperienze, (e) => `${e.paeseSlug}/${e.slug}`, ['slug', 'paeseSlug', 'destinazioneSlug', 'giudizio', 'tripSlugs', 'immagine']),
    tripMeta: TRIP_META.map((m) => (metaTr.has(m.tripSlug) ? sovrapponiMeta(m, metaTr.get(m.tripSlug)!) : m)),
  }
  REGISTRI[lingua] = r
  return r
}

export function getAllPaesi(lingua: Lingua): Paese[] {
  return registro(lingua).paesi
}

export function getPaese(slug: string, lingua: Lingua): Paese | undefined {
  return registro(lingua).paesi.find((p) => p.slug === slug)
}

export function getDestinazioniByPaese(paeseSlug: string, lingua: Lingua): Destinazione[] {
  return registro(lingua).destinazioni.filter((d) => d.paeseSlug === paeseSlug).sort((a, b) => a.ordine - b.ordine)
}

export function getDestinazione(paeseSlug: string, slug: string, lingua: Lingua): Destinazione | undefined {
  return registro(lingua).destinazioni.find((d) => d.paeseSlug === paeseSlug && d.slug === slug)
}

export function getAllDestinazioni(lingua: Lingua): Destinazione[] {
  return registro(lingua).destinazioni
}

export function getEsperienzeByPaese(paeseSlug: string, lingua: Lingua): Esperienza[] {
  return registro(lingua).esperienze.filter((e) => e.paeseSlug === paeseSlug)
}

export function getEsperienza(paeseSlug: string, slug: string, lingua: Lingua): Esperienza | undefined {
  return registro(lingua).esperienze.find((e) => e.paeseSlug === paeseSlug && e.slug === slug)
}

export function getAllEsperienze(lingua: Lingua): Esperienza[] {
  return registro(lingua).esperienze
}

export function getEsperienzeByDestinazione(destinazioneSlug: string, lingua: Lingua): Esperienza[] {
  return registro(lingua).esperienze.filter((e) => e.destinazioneSlug === destinazioneSlug)
}

export function getDestinazioniByEsperienza(esperienza: Esperienza, lingua: Lingua): Destinazione | undefined {
  return registro(lingua).destinazioni.find((d) => d.slug === esperienza.destinazioneSlug)
}

const metaPulite = new Map<string, TripMeta>()

export function getTripMeta(tripSlug: string, lingua: Lingua): TripMeta | undefined {
  const chiave = `${lingua}:${tripSlug}`
  const cached = metaPulite.get(chiave)
  if (cached) return cached
  const raw = registro(lingua).tripMeta.find((t) => t.tripSlug === tripSlug)
  if (!raw) return undefined
  const clean = pulisci(raw)
  metaPulite.set(chiave, clean)
  return clean
}

/** Viaggi (dal parser markdown) che toccano una destinazione. */
export function getViaggiByDestinazione(destinazione: Destinazione, lingua: Lingua): Viaggio[] {
  return destinazione.tripSlugs
    .map((slug) => getViaggioBySlug(slug, lingua))
    .filter((v): v is Viaggio => Boolean(v))
}

/** Viaggi (dal parser markdown) collegati a un'esperienza. */
/** Le esperienze che toccano un viaggio (il suo slug in `tripSlugs`): prima quelle con il giudizio di Rick, poi quelle con la foto. */
export function getEsperienzeDelViaggio(tripSlug: string, lingua: Lingua): Esperienza[] {
  const peso = (e: Esperienza) => (e.giudizio !== 'da-verificare' ? 0 : 2) + (e.immagine ? 0 : 1)
  return registro(lingua)
    .esperienze.filter((e) => e.tripSlugs.includes(tripSlug))
    .map((e, i) => ({ e, i }))
    .sort((x, y) => peso(x.e) - peso(y.e) || x.i - y.i)
    .map(({ e }) => e)
}

export function getViaggiByEsperienza(esperienza: Esperienza, lingua: Lingua): Viaggio[] {
  return esperienza.tripSlugs
    .map((slug) => getViaggioBySlug(slug, lingua))
    .filter((v): v is Viaggio => Boolean(v))
}

/** Destinazioni collegate a un'esperienza (di solito una sola, ma il tipo resta un array per uniformità). */
export function getDestinazioniByEsperienzaSlug(esperienza: Esperienza, lingua: Lingua): Destinazione[] {
  const d = registro(lingua).destinazioni.find((d) => d.slug === esperienza.destinazioneSlug)
  return d ? [d] : []
}

/** Esperienze collegate a una destinazione tramite gli slug espliciti sulla destinazione stessa. */
export function getEsperienzeDiDestinazione(destinazione: Destinazione, lingua: Lingua): Esperienza[] {
  const tutte = registro(lingua).esperienze
  return destinazione.esperienzeSlugs
    .map((slug) => tutte.find((e) => e.slug === slug))
    .filter((e): e is Esperienza => Boolean(e))
}

// --- Paesi e regioni ---

/** «Transilvania · Romania» per le regioni, il nome e basta per i Paesi. */
export function nomeConStato(p: Paese): string {
  return p.tipo === 'regione' && p.stato ? `${p.nome} · ${p.stato}` : p.nome
}

/** Il Paese ha almeno un viaggio (come principale nei dati di viaggio) o una destinazione? */
function haContenuti(p: Paese): boolean {
  return TRIP_META.some((m) => m.paeseSlug === p.slug) || DESTINAZIONI.some((d) => d.paeseSlug === p.slug)
}

/**
 * Quanti Stati sovrani ci sono in una lista di schede, per i contatori «N Paesi»: contano
 * solo le schede con almeno un viaggio o una destinazione; una regione (`tipo: 'regione'`)
 * non conta da sola ma vale per il suo Stato, una volta sola e solo se lo Stato non ha già
 * una sua scheda nella lista (Borneo malese + Malesia = 1, Florida + New York + California
 * = 1 per gli Stati Uniti). Funziona con le schede di qualunque lingua.
 */
export function contaPaesi(lista: Paese[]): number {
  const conContenuti = lista.filter(haContenuti)
  const nomi = new Set(conContenuti.filter((p) => p.tipo !== 'regione').map((p) => p.nome.toLowerCase()))
  const stati = new Set(
    conContenuti
      .filter((p) => p.tipo === 'regione')
      .map((p) => (p.stato ?? p.nome).toLowerCase())
      .filter((s) => !nomi.has(s)),
  )
  return nomi.size + stati.size
}
