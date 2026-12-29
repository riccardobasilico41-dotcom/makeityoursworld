import type { Guida } from '@/content/guide/types'
import { guidaBorneo } from './borneo-itinerario'
import { guidaBulgariaBanskoRila } from './bulgaria-bansko-rila'
import { guidaCanada } from './canada-itinerario'
import { guidaCinaPaesaggi } from './cina-paesaggi'
import { guidaClassicJapan } from './classic-japan'
import { guidaCroazia } from './croazia-itinerario'
import { guidaFilippineItinerario } from './filippine-itinerario'
import { guidaLapponiaSvedeseAbisko } from './lapponia-svedese-abisko'
import { guidaMontenegroItinerario } from './montenegro-itinerario'
import { guidaTransilvaniaExpress } from './transilvania-express'
import { guidaTromso } from './tromso'
import { guidaTurchiaItinerario } from './turchia-itinerario'
import { guidaCinaClassica } from './cina-classica'
import { guidaCorea } from './corea-del-sud-itinerario'
import { guidaCostaRicaItinerario } from './costa-rica-itinerario'
import { guidaEgittoCompleto } from './egitto-completo'
import { guidaFlorida } from './florida-road-trip'
import { guidaGiappone } from './giappone-itinerario'
import { guidaGiavaBaliGili } from './giava-bali-gili'
import { guidaGiordania } from './giordania-itinerario'
import { guidaIndiaRajasthanVaranasi } from './india-rajasthan-varanasi'
import { guidaIslanda2023 } from './islanda-2023'
import { guidaLofotenEstate2025 } from './lofoten-estate-2025'
import { guidaMalesiaSingapore } from './malesia-singapore'
import { guidaMarocco } from './marocco-itinerario'
import { guidaMessicoBeachLife } from './messico-beach-life'
import { guidaNewYork } from './new-york-itinerario'
import { guidaPeruDueSettimane } from './peru-due-settimane'
import { guidaPeru } from './peru-itinerario'
import { guidaSriLanka } from './sri-lanka-2023'
import { guidaSumatraMentawai } from './sumatra-mentawai'
import { guidaThailandia } from './thailandia'
import { guidaBaliNusaKomodo } from './bali-nusa-komodo'
import { guidaBaliSulawesiRajaAmpat } from './bali-sulawesi-raja-ampat'
import { guidaIndonesia } from './indonesia-itinerario'
import { guidaIndonesiaIsolaPerIsola } from './indonesia-isola-per-isola'
import { guidaIndiaSudTajMahal } from './india-sud-taj-mahal'
import { guidaIndiaRajasthan10Giorni } from './india-rajasthan-10-giorni'
import { guidaMessicoYucatanCompleto } from './messico-yucatan-completo'
import { guidaMessicoIslandHopping } from './messico-island-hopping'
import { guidaMessicoDiaDeLosMuertos } from './messico-dia-de-los-muertos'
import { guidaMessicoCdmxBajaCalifornia } from './messico-cdmx-baja-california'
import { guidaMaldive } from './maldive-guida'
import { guidaLondraCotswolds } from './londra-cotswolds'
import { guidaScoziaHighlandsDistillerie } from './scozia-highlands-distillerie'
import { guidaIrlandaDueIrlande } from './irlanda-due-irlande'
import { guidaManchesterLiverpoolPremierLeague } from './manchester-liverpool-premier-league'
import { guidaBrightonSevenSisters } from './brighton-seven-sisters'
import { guidaCapitaliNordiche } from './capitali-nordiche'
import { guidaCapitaliBaltiche } from './capitali-baltiche'
import { guidaEgittoMare } from './egitto-mare-luxor-cairo'
import { guidaMaroccoCittaImperiali } from './marocco-citta-imperiali'
import { guidaThailandiaNord } from './thailandia-nord'
import { guidaBoliviaItinerario } from './bolivia-itinerario'
import { guidaBrasileItinerario } from './brasile-itinerario'
import { guidaCalifornia } from './california-road-trip'
import { guidaCentroAmericaItinerario } from './centro-america-itinerario'
import { guidaHokkaidoSciGiappone } from './hokkaido-sci-giappone'
import { guidaOkinawaEstate } from './okinawa-estate'
import { guidaArabiaSaudita } from './arabia-saudita-itinerario'
import { guidaStopoverGolfo } from './stopover-golfo'
import { guidaPragaWeekend } from './praga-weekend'
import { guidaViennaWeekend } from './vienna-weekend'
import { guidaParigi } from './parigi-5-giorni'
import { guidaNormandiaBretagna } from './normandia-bretagna'
import { guidaCastelliLoira } from './castelli-loira'
import { guidaBordeaux } from './bordeaux-e-vigneti'
import { guidaRotteDeiViniFrancia } from './rotte-dei-vini-francia'
import { guidaProvenzaCamargue } from './provenza-camargue'
import { guidaCostaAzzurra } from './costa-azzurra'
import { guidaAndalusia } from './andalusia-itinerario'
import { guidaLisbona } from './lisbona-weekend'
import { guidaAmsterdamWeekend } from './amsterdam-weekend'
import { guidaBaleari } from './baleari-itinerario'
import { guidaCanarie } from './canarie-itinerario'
import { guidaSpagnaNordItinerario } from './spagna-nord-itinerario'
import { guidaBerlinoWeekend } from './berlino-weekend'
import { guidaBudapestWeekend } from './budapest-weekend'
import { guidaCracoviaWeekend } from './cracovia-weekend'
import { guidaSvizzeraAlpiVan } from './svizzera-alpi-van'
import { guidaTourDuMontBlanc } from './tour-du-mont-blanc'
import { guidaSettimanaBiancaFrancia } from './settimana-bianca-francia'
import { guidaDolomitiRoadtrip } from './dolomiti-roadtrip'
import { guidaRoma4Giorni } from './roma-4-giorni'
import { guidaFirenze3Giorni } from './firenze-3-giorni'
import { guidaVenezia3Giorni } from './venezia-3-giorni'
import { guidaMilanoEILaghi } from './milano-e-i-laghi'
import { guidaNapoli3Giorni } from './napoli-3-giorni'
import { guidaTorino2Giorni } from './torino-2-giorni'
import { guidaGrandiCittaItalia } from './grandi-citta-italia'
import { guidaCostieraEIsole } from './costiera-e-isole'
import { guidaSardegnaDueAnime } from './sardegna-due-anime'
import { guidaSettimanaBianca } from './settimana-bianca'
import { guidaSiciliaItinerario } from './sicilia-itinerario'
import { guidaSiciliaCompleta } from './sicilia-completa'
import { guidaIsoleSiciliane } from './isole-siciliane'
import { guidaEolieInVela } from './eolie-in-vela'
import { guidaRotteDeiVini } from './rotte-dei-vini-itinerario'

/**
 * Guide PDF tradotte in inglese: slug del viaggio (italiano, canonico) → guida.
 * Uno slug assente qui ricade sulla guida italiana (vedi guidaPerLingua in
 * src/content/guide/lingue.ts). Procedura: docs/guide-tradotte.md.
 * indonesia-comune.ts non è una guida: sono le sezioni Paese condivise da
 * giava-bali-gili e sumatra-mentawai. borneo-itinerario importa le sezioni Paese
 * dalla traduzione di malesia-singapore. indonesia-itinerario prende le sezioni Paese
 * da indonesia-comune; bali-nusa-komodo, bali-sulawesi-raja-ampat e
 * indonesia-isola-per-isola le prendono dalla traduzione di indonesia-itinerario.
 * Le guide britanniche (scozia, irlanda, manchester, brighton) prendono le sezioni
 * Regno Unito dalla traduzione di londra-cotswolds; egitto-mare-luxor-cairo riusa
 * parti di egitto-completo, marocco-citta-imperiali di marocco-itinerario,
 * thailandia-nord di thailandia. tour-du-mont-blanc e settimana-bianca-francia prendono
 * le sezioni Francia da francia-comune.
 */
export const guide: Record<string, Guida> = {
  'lofoten-estate-2025': guidaLofotenEstate2025,
  'islanda-2023': guidaIslanda2023,
  'india-rajasthan-varanasi': guidaIndiaRajasthanVaranasi,
  'cina-classica': guidaCinaClassica,
  'giappone-itinerario': guidaGiappone,
  'messico-beach-life': guidaMessicoBeachLife,
  'peru-itinerario': guidaPeru,
  'peru-due-settimane': guidaPeruDueSettimane,
  'giava-bali-gili': guidaGiavaBaliGili,
  'sumatra-mentawai': guidaSumatraMentawai,
  'costa-rica-itinerario': guidaCostaRicaItinerario,
  'sri-lanka-2023': guidaSriLanka,
  'giordania-itinerario': guidaGiordania,
  'egitto-completo': guidaEgittoCompleto,
  thailandia: guidaThailandia,
  'marocco-itinerario': guidaMarocco,
  'new-york-itinerario': guidaNewYork,
  'florida-road-trip': guidaFlorida,
  'malesia-singapore': guidaMalesiaSingapore,
  'borneo-itinerario': guidaBorneo,
  'corea-del-sud-itinerario': guidaCorea,
  'canada-itinerario': guidaCanada,
  'lapponia-svedese-abisko': guidaLapponiaSvedeseAbisko,
  tromso: guidaTromso,
  'transilvania-express': guidaTransilvaniaExpress,
  'bulgaria-bansko-rila': guidaBulgariaBanskoRila,
  'turchia-itinerario': guidaTurchiaItinerario,
  'croazia-itinerario': guidaCroazia,
  'montenegro-itinerario': guidaMontenegroItinerario,
  'filippine-itinerario': guidaFilippineItinerario,
  'cina-paesaggi': guidaCinaPaesaggi,
  'classic-japan': guidaClassicJapan,
  'bali-nusa-komodo': guidaBaliNusaKomodo,
  'bali-sulawesi-raja-ampat': guidaBaliSulawesiRajaAmpat,
  'indonesia-itinerario': guidaIndonesia,
  'indonesia-isola-per-isola': guidaIndonesiaIsolaPerIsola,
  'india-sud-taj-mahal': guidaIndiaSudTajMahal,
  'india-rajasthan-10-giorni': guidaIndiaRajasthan10Giorni,
  'messico-yucatan-completo': guidaMessicoYucatanCompleto,
  'messico-island-hopping': guidaMessicoIslandHopping,
  'messico-dia-de-los-muertos': guidaMessicoDiaDeLosMuertos,
  'messico-cdmx-baja-california': guidaMessicoCdmxBajaCalifornia,
  'maldive-guida': guidaMaldive,
  'londra-cotswolds': guidaLondraCotswolds,
  'scozia-highlands-distillerie': guidaScoziaHighlandsDistillerie,
  'irlanda-due-irlande': guidaIrlandaDueIrlande,
  'manchester-liverpool-premier-league': guidaManchesterLiverpoolPremierLeague,
  'brighton-seven-sisters': guidaBrightonSevenSisters,
  'capitali-nordiche': guidaCapitaliNordiche,
  'capitali-baltiche': guidaCapitaliBaltiche,
  'egitto-mare-luxor-cairo': guidaEgittoMare,
  'marocco-citta-imperiali': guidaMaroccoCittaImperiali,
  'thailandia-nord': guidaThailandiaNord,
  'bolivia-itinerario': guidaBoliviaItinerario,
  'brasile-itinerario': guidaBrasileItinerario,
  'california-road-trip': guidaCalifornia,
  'centro-america-itinerario': guidaCentroAmericaItinerario,
  'hokkaido-sci-giappone': guidaHokkaidoSciGiappone,
  'okinawa-estate': guidaOkinawaEstate,
  'arabia-saudita-itinerario': guidaArabiaSaudita,
  'stopover-golfo': guidaStopoverGolfo,
  'praga-weekend': guidaPragaWeekend,
  'vienna-weekend': guidaViennaWeekend,
  'parigi-5-giorni': guidaParigi,
  'normandia-bretagna': guidaNormandiaBretagna,
  'castelli-loira': guidaCastelliLoira,
  'bordeaux-e-vigneti': guidaBordeaux,
  'rotte-dei-vini-francia': guidaRotteDeiViniFrancia,
  'provenza-camargue': guidaProvenzaCamargue,
  'costa-azzurra': guidaCostaAzzurra,
  'andalusia-itinerario': guidaAndalusia,
  'lisbona-weekend': guidaLisbona,
  'amsterdam-weekend': guidaAmsterdamWeekend,
  'baleari-itinerario': guidaBaleari,
  'canarie-itinerario': guidaCanarie,
  'spagna-nord-itinerario': guidaSpagnaNordItinerario,
  'berlino-weekend': guidaBerlinoWeekend,
  'budapest-weekend': guidaBudapestWeekend,
  'cracovia-weekend': guidaCracoviaWeekend,
  'svizzera-alpi-van': guidaSvizzeraAlpiVan,
  'tour-du-mont-blanc': guidaTourDuMontBlanc,
  'settimana-bianca-francia': guidaSettimanaBiancaFrancia,
  'dolomiti-roadtrip': guidaDolomitiRoadtrip,
  'roma-4-giorni': guidaRoma4Giorni,
  'firenze-3-giorni': guidaFirenze3Giorni,
  'venezia-3-giorni': guidaVenezia3Giorni,
  'milano-e-i-laghi': guidaMilanoEILaghi,
  'napoli-3-giorni': guidaNapoli3Giorni,
  'torino-2-giorni': guidaTorino2Giorni,
  'grandi-citta-italia': guidaGrandiCittaItalia,
  'costiera-e-isole': guidaCostieraEIsole,
  'sardegna-due-anime': guidaSardegnaDueAnime,
  'settimana-bianca': guidaSettimanaBianca,
  'sicilia-itinerario': guidaSiciliaItinerario,
  'sicilia-completa': guidaSiciliaCompleta,
  'isole-siciliane': guidaIsoleSiciliane,
  'eolie-in-vela': guidaEolieInVela,
  'rotte-dei-vini-itinerario': guidaRotteDeiVini,
}
