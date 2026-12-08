import { isLingua } from '@/lib/i18n/config'
import { vociIndice } from '@/lib/ricerca-indice'

// Indice della ricerca nel sito: generato al build, scaricato dal client
// alla prima apertura del pannello «Cerca» (mai nel bundle JavaScript).
export const dynamic = 'force-static'

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return Response.json(vociIndice(isLingua(lang) ? lang : 'en'))
}
