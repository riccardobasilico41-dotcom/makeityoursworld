import type { Guida } from '@/content/guide/types'
import { guidaCinaClassica } from './cina-classica'
import { guidaCostaRicaItinerario } from './costa-rica-itinerario'
import { guidaGiappone } from './giappone-itinerario'
import { guidaGiavaBaliGili } from './giava-bali-gili'
import { guidaIndiaRajasthanVaranasi } from './india-rajasthan-varanasi'
import { guidaIslanda2023 } from './islanda-2023'
import { guidaLofotenEstate2025 } from './lofoten-estate-2025'
import { guidaMessicoBeachLife } from './messico-beach-life'
import { guidaPeruDueSettimane } from './peru-due-settimane'
import { guidaPeru } from './peru-itinerario'
import { guidaSriLanka } from './sri-lanka-2023'
import { guidaSumatraMentawai } from './sumatra-mentawai'

/**
 * Guide PDF tradotte in inglese: slug del viaggio (italiano, canonico) → guida.
 * Uno slug assente qui ricade sulla guida italiana (vedi guidaPerLingua in
 * src/content/guide/lingue.ts). Procedura: docs/guide-tradotte.md.
 * indonesia-comune.ts non è una guida: sono le sezioni Paese condivise da
 * giava-bali-gili e sumatra-mentawai.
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
}
