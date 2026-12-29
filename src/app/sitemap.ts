import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { getAllViaggi } from '@/lib/viaggi'
import { getAllPaesi, getDestinazioniByPaese, getEsperienzeByPaese } from '@/lib/geo'
import { getAllMeraviglie } from '@/lib/meraviglie'
import { listeAttrezzatura } from '@/content/attrezzatura'
import { LINGUE_PUBBLICATE, LINGUA_PREDEFINITA, LOCALE } from '@/lib/i18n/config'
import { localizza } from '@/lib/i18n/percorsi'
import { AREE } from '@/lib/aree'
import { getAllConsigli } from '@/lib/consigli'
import { dateContenuto } from '@/lib/date-contenuti'

export default function sitemap(): MetadataRoute.Sitemap {
  // i percorsi sono canonici (italiani): ogni voce esce una volta per lingua, con gli hreflang verso le altre
  const paesi = getAllPaesi('it')

  // data vera dell'ultima modifica del testo (src/content/date-contenuti.json, presa da git):
  // solo dove c'è, mai la data della build
  type Voce = { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly'; lastModified?: string }
  const routes: Voce[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/viaggi', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/dove-vado', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/destinazioni', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/meraviglie', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/consigli', priority: 0.8, changeFrequency: 'weekly' as const },
    ...getAllConsigli().map((c) => ({
      path: `/consigli/${c.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
      lastModified: dateContenuto('consigli', c.slug)?.aggiornato,
    })),
    { path: '/trasparenza', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/lavoriamo-insieme', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: '/chi-sono', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/amazzonia', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/red-bull-can-you-make-it', priority: 0.6, changeFrequency: 'yearly' as const },
    ...AREE.map((a) => ({ path: `/aree/${a.slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
    { path: '/come-lavoro', priority: 0.5, changeFrequency: 'yearly' as const },
    ...getAllMeraviglie('it').map((m) => ({
      path: `/meraviglie/${m.slug}`,
      priority: 0.8,
      changeFrequency: 'monthly' as const,
      lastModified: dateContenuto('meraviglie', m.slug)?.aggiornato,
    })),
    { path: '/guide-pdf', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/attrezzatura', priority: 0.7, changeFrequency: 'monthly' as const },
    ...listeAttrezzatura.map((l) => ({
      path: `/attrezzatura/${l.slug}`,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
    })),
    ...getAllViaggi('it').map((v) => ({
      path: `/viaggi/${v.slug}`,
      priority: 0.8,
      changeFrequency: 'monthly' as const,
      lastModified: dateContenuto('viaggi', v.slug)?.aggiornato,
    })),
    ...paesi.map((p) => ({
      path: `/destinazioni/${p.slug}`,
      priority: 0.9,
      changeFrequency: 'weekly' as const,
      lastModified: dateContenuto('paesi', p.slug)?.aggiornato,
    })),
    ...paesi.flatMap((p) =>
      getDestinazioniByPaese(p.slug, 'it').map((d) => ({
        path: `/destinazioni/${p.slug}/${d.slug}`,
        priority: 0.7,
        changeFrequency: 'monthly' as const,
        // le destinazioni stanno nel file del Paese: stessa data
        lastModified: dateContenuto('paesi', p.slug)?.aggiornato,
      }))
    ),
    ...paesi.flatMap((p) =>
      getEsperienzeByPaese(p.slug, 'it').map((e) => ({
        path: `/esperienze/${p.slug}/${e.slug}`,
        priority: 0.7,
        changeFrequency: 'monthly' as const,
        lastModified: dateContenuto('esperienze', p.slug)?.aggiornato,
      }))
    ),
  ]

  // lastModified solo con la data vera della pagina: la data della build, uguale per tutti gli
  // indirizzi e diversa a ogni deploy, porta Google a ignorare il lastmod dell'intera sitemap.
  return routes.flatMap((route) => {
    const lingue = Object.fromEntries([
      ...LINGUE_PUBBLICATE.map((l) => [LOCALE[l].html, `${siteConfig.url}${localizza(route.path, l)}`]),
      ['x-default', `${siteConfig.url}${localizza(route.path, LINGUA_PREDEFINITA)}`],
    ])
    return LINGUE_PUBBLICATE.map((l) => ({
      url: `${siteConfig.url}${localizza(route.path, l)}`,
      ...(route.lastModified ? { lastModified: route.lastModified } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: lingue },
    }))
  })
}
