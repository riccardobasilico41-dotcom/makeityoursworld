import type { Lingua } from '@/lib/i18n/config'
import { JsonLd } from '@/components/JsonLd'
import { ElencoFaq } from '@/components/scheda/Faq'
import { faqJsonLd, vociFaq, type DomandaRisposta } from '@/lib/structured-data'

/*
 * Domande frequenti costruite dai campi pratici (costo, durata, periodo…) di viaggi ed esperienze.
 * Le stesse domande e risposte, con lo stesso testo, sono visibili qui (fisarmonica <details>,
 * tutte chiuse: le risposte sono già nella scheda pratica) e marcate in JSON-LD FAQPage.
 * Google chiede che il markup FAQ corrisponda a testo visibile: prima la pagina emetteva solo il JSON-LD.
 * `giaVisibili`: domande mostrate altrove nella pagina (es. le domande dei lettori), solo nel JSON-LD.
 */

const TITOLO: Record<Lingua, string> = {
  it: 'Domande frequenti',
  en: 'FAQ',
  es: 'Preguntas frecuentes',
}

export function DomandeRapide({
  voci,
  giaVisibili = [],
  lingua,
  className,
}: {
  voci: DomandaRisposta[]
  giaVisibili?: DomandaRisposta[]
  lingua: Lingua
  className?: string
}) {
  const mostrate = vociFaq(voci)
  if (mostrate.length < 2) return null
  const jsonLd = faqJsonLd([...mostrate, ...giaVisibili], lingua)

  return (
    <section id="domande-frequenti" aria-labelledby="domande-frequenti-titolo" className={['scroll-mt-24', className].filter(Boolean).join(' ')}>
      {jsonLd && <JsonLd data={jsonLd} />}
      <h2 id="domande-frequenti-titolo" className="titolo-sezione text-alpine">
        {TITOLO[lingua]}
      </h2>
      <ElencoFaq
        voci={mostrate.map((v) => ({
          domanda: v.domanda,
          risposta: v.risposta.split(/\n{2,}/).map((p, j) => <p key={j}>{p}</p>),
        }))}
      />
    </section>
  )
}
