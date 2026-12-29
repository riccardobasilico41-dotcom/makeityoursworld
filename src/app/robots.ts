import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Content Signals (contentsignals.org): sì alla ricerca e alle risposte delle AI che citano
      // la pagina, no all'addestramento dei modelli. `other` di Next scrive la riga così com'è.
      other: { 'Content-Signal': 'search=yes, ai-input=yes, ai-train=no' },
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}
