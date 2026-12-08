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

/**
 * Guide PDF tradotte in inglese: slug del viaggio (italiano, canonico) → guida.
 * Uno slug assente qui ricade sulla guida italiana (vedi guidaPerLingua in
 * src/content/guide/lingue.ts). Procedura: docs/guide-tradotte.md.
 * indonesia-comune.ts non è una guida: sono le sezioni Paese condivise da
 * giava-bali-gili e sumatra-mentawai. borneo-itinerario importa le sezioni Paese
 * dalla traduzione di malesia-singapore.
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
}
