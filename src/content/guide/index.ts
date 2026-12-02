import type { Guida } from './types'
import { guidaGiappone } from './giappone-itinerario'
import { guidaGiordania } from './giordania-itinerario'
import { guidaPeru } from './peru-itinerario'
import { guidaSriLanka } from './sri-lanka-2023'
// un file per lotto, così chi li compila in parallelo non si pesta i piedi
import { guideItalia } from './lotti/italia'
import { guideFranciaAlpi } from './lotti/francia-alpi'
import { guideEuropa } from './lotti/europa'
import { guideAsia } from './lotti/asia'
import { guideAmeriche } from './lotti/americhe'
import { guideMedioOriente } from './lotti/medio-oriente'
// guide nuove di dicembre 2026: un lotto per agente
import { guideN01 } from './lotti/n01'
import { guideN02 } from './lotti/n02'
import { guideN03 } from './lotti/n03'
import { guideN04 } from './lotti/n04'
import { guideN05 } from './lotti/n05'
import { guideN06 } from './lotti/n06'
import { guideN07 } from './lotti/n07'
import { guideN08 } from './lotti/n08'
import { guideN09 } from './lotti/n09'
import { guideN10 } from './lotti/n10'
import { guideN11 } from './lotti/n11'
import { guideN12 } from './lotti/n12'
import { guideN13 } from './lotti/n13'
import { guideN14 } from './lotti/n14'
import { guideN15 } from './lotti/n15'
import { guideN16 } from './lotti/n16'
import { guideN17 } from './lotti/n17'
import { guideN18 } from './lotti/n18'
import { guideN19 } from './lotti/n19'
import { guideN20 } from './lotti/n20'
import { guideN21 } from './lotti/n21'
import { guideN22 } from './lotti/n22'
import { guideN23 } from './lotti/n23'
import { guideN24 } from './lotti/n24'
import { guideN25 } from './lotti/n25'
import { guideN26 } from './lotti/n26'

/** Registro delle guide PDF: lo slug è quello della pagina /guide/[slug]/stampa. */
export const guide: Record<string, Guida> = {
  'giordania-itinerario': guidaGiordania,
  'giappone-itinerario': guidaGiappone,
  'peru-itinerario': guidaPeru,
  'sri-lanka-2023': guidaSriLanka,
  ...guideItalia,
  ...guideFranciaAlpi,
  ...guideEuropa,
  ...guideAsia,
  ...guideAmeriche,
  ...guideMedioOriente,
  ...guideN01,
  ...guideN02,
  ...guideN03,
  ...guideN04,
  ...guideN05,
  ...guideN06,
  ...guideN07,
  ...guideN08,
  ...guideN09,
  ...guideN10,
  ...guideN11,
  ...guideN12,
  ...guideN13,
  ...guideN14,
  ...guideN15,
  ...guideN16,
  ...guideN17,
  ...guideN18,
  ...guideN19,
  ...guideN20,
  ...guideN21,
  ...guideN22,
  ...guideN23,
  ...guideN24,
  ...guideN25,
  ...guideN26,
}
