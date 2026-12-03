/** Slug italiani dei viaggi rinominati: il proxy li porta con un 308 al nome nuovo. */
export const VECCHI_SLUG_VIAGGI: Record<string, string> = {
  'giordania-360': 'giordania-itinerario',
  'marocco-360': 'marocco-itinerario',
  'new-york-360': 'new-york-itinerario',
  'florida-360': 'florida-road-trip',
  'costa-rica-360': 'costa-rica-itinerario',
  'giappone-360': 'giappone-itinerario',
  // Islanda: il viaggio è di fine luglio-inizio agosto 2023 (eruzione del Litli-Hrútur), non del 2024.
  // Anche gli slug tradotti vecchi: dopo il cambio di slug.json non si traducono più all'indietro.
  'islanda-2024': 'islanda-2023',
  'iceland-2024': 'islanda-2023',
  'islandia-2024': 'islanda-2023',
}

/** Guide PDF rinominate insieme al viaggio: /guide-pdf/<vecchio>.pdf → /guide-pdf/<nuovo>.pdf (redirect in next.config.ts). */
export const VECCHI_SLUG_GUIDE_PDF: Record<string, string> = {
  'islanda-2024': 'islanda-2023',
}
