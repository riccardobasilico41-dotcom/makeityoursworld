# Audit contenuti — 29 dicembre 2026

Solo lettura: nessun file del sito toccato. Dati estratti dai moduli reali (`getAllPaesi`, `getAllDestinazioni`, `getAllEsperienze`, `getAllViaggi`, `getTripMeta`, `CONSIGLI`) con script in scratchpad, più `guide-pdf*.json`, `date-contenuti.json` e i markdown dei viaggi.

## 1. Numeri generali

| Voce | Totale | Mancanti | Note |
|---|---|---|---|
| Paesi/regioni | 58 | 0 senza scheda pratica, 0 senza viaggio principale | 7 Paesi senza nessun viaggio: Belize, Estonia, Irlanda del Nord, Lettonia, Panama, Qatar, Singapore (coperti da viaggi combinati), più Tanzania (nessun viaggio) |
| Viaggi | 98 | — | 97 hanno ancora «Stato bozza: 🟡 in lavorazione» (non visibile in pagina, ma il dato è vecchio) |
| Guida PDF IT | 97/98 | 1 | manca `messico-island-hopping` (in lavorazione ora) |
| Guida PDF EN | 97/98 | 1 | stessa |
| Guida PDF ES | **0/98** | **98** | `guide-pdf-es.json` è vuoto: la pagina ES offre il PDF italiano |
| Viaggi senza esperienze collegate | 0 | 0 | |
| Giorni (titoli `### Giorno N`) | 1.049 | 11 senza foto | 8 sono giorni di rientro (voluto); veri buchi: Costa Rica G11 (Corcovado), Classic Japan G6 (Alpine Route), Sumatra G13 |
| Destinazioni | 390 | FAQ 0, gite 1 (Maldive), foto 0, mini guida (`luoghi`/`zone`) 0 | l'item 17 dell'audit di novembre (82 senza FAQ) è chiuso |
| Destinazioni visitate senza «La mia esperienza» | 17 | 17 | invariato da novembre: 11 Messico, 3 Tanzania, 2 Maldive, Hakuba |
| Destinazioni non visitate | 12 | — | Choquequirao, Danum Valley, Gunung Mulu, Liwa/Al Ain, Umluj, Pantanal, Manaus, 4 Canada, Arusha |
| Esperienze | 453 | 197 senza ricordo, 150 senza foto, **230 con giudizio «da verificare»** | il giudizio di Rick manca su metà delle esperienze |
| Consigli (articoli) | 83 | — | 12 «dove andare a <mese>», 18 dove dormire, 23 dove mangiare, ~13 confronti |
| Viaggi con budget totale | 9/98 | 89 | invariato da novembre |
| «Il viaggio in breve» completo (6 campi) | 0/98 | 6 tutti vuoti, 92 parziali | vuoti: Lofoten, Islanda, Marocco, Messico Beach Life, Lapponia, Tromsø (cioè proprio i viaggi top) |

### Traduzioni
- File: 0 mancanti in EN e ES (`tools/copertura-i18n.py`), slug tutti tradotti.
- Campi identici all'italiano: 13 in EN e 18 in ES, quasi tutti nomi propri (corretto). Da guardare: `canada/charlevoix-tadoussac` (2-3 campi), `marocco/essaouira.doveMangiare` ES («Triskala, La Table by Madada **o** Des Rêves»).
- Markdown EN/ES dei viaggi: nessuna riga in italiano rimasta (controllo a parole spia).
- Unico vero buco di lingua: **i PDF spagnoli** (0 su 98).

### Bozze e note di lavoro
- «Nota su questa bozza»: presente in 87 viaggi, ma la sezione è **nascosta** dal parser (`src/lib/viaggi.ts:143`). Contiene la lista «Cosa manca ancora»: in 48 note mancano ricordi/aneddoti, 35 alloggi, 33 date, 14 ristoranti.
- «da confermare» nel testo pubblico: 0. Nelle note di redazione: 7 (Costa Rica anno; Jaipur «Pearl Palace Heritage»; Classic Japan Alpine Route fatta o no).
- «da verificare» nel testo pubblico: 3 (Provenza-Camargue, Indonesia isola per isola, Bali-Sulawesi-Raja Ampat).

### Date e prezzi
- `date-contenuti.json`: nessun «aggiornato» più vecchio di 6 mesi (il più vecchio: esperienze 2026-11-03).
- Schede Paese: 43 su 58 dicono «aggiornata a settembre 2026» (da rivedere a marzo).
- **Prezzi con anno 2025**: 22 righe nei viaggi (Brasile 2, Turchia, Thailandia nord, Svizzera, Perù, Parigi, Okinawa, Maldive, Londra, Florida, California, Canada…) e 49 in destinazioni/consigli/paesi (Thailandia 8, Brasile 5, Cina 4, Indonesia 4, Giappone 3, Canada 3). Molte tariffe cambiano il 1° gennaio: giro di verifica a gennaio 2027.

### Prima persona (Rick)
- Densità di frasi in prima persona (per 1.000 parole, testo pubblico): mediana 4,3. Quasi zero in Hokkaido (0), India del Sud (0), Svizzera in van (0,2), Okinawa (0,3), Due Irlande (0,6), Marocco città imperiali (0,8), Sumatra (0,9), Dolomiti (1,0), Rajasthan 10 gg (1,0), Manchester-Liverpool (1,1). Tutti viaggi fatti da Rick (conferma 6/11/2026).
- `docs/domande-ricordi-2026-12.md`: **442 domande, 123 con risposta (28%)**; 55 viaggi senza nemmeno una risposta.
- `docs/DOMANDE-RICORDI.md` (destinazioni): 107 domande generiche aperte su 25 Paesi.

## 2. Per Paese

V = viaggi · PDF ES = viaggi senza PDF spagnolo · D = destinazioni · D-ric = visitate senza ricordo · D-mang/D-dorm = senza testo «dove mangiare/dormire» · E = esperienze · Consigli = articoli per tema (m = mangiare, d = dormire, c = confronti, q = quando, a = altro)

| Paese | V | PDF ES | Giorni senza foto | D | D-ric | D-mang | D-dorm | E | Consigli |
|---|---|---|---|---|---|---|---|---|---|
| Italia | 16 | 16 | 0 | 18 | 0 | 0 | 0 | 30 | d1 m1 (solo Roma) |
| Francia | 9 | 9 | 0 | 12 | 0 | 0 | 0 | 45 | d1 m1 a1 (solo Parigi) |
| Indonesia | 6 | 6 | 5 | 9 | 0 | 1 | 0 | 24 | c2 |
| Messico | 5 | 5 | 0 | 23 | **11** | 4 | 2 | 24 | m5 d1 c2 a2 |
| Giappone | 4 | 4 | 4 | 22 | 1 | 14 | 11 | 21 | m2 d2 q1 c1 a3 |
| Spagna | 4 | 4 | 0 | 13 | 0 | 0 | 0 | 10 | c1 |
| India | 3 | 3 | 0 | 16 | 0 | 2 | 1 | 16 | a1 (costo) |
| Inghilterra | 3 | 3 | 0 | 11 | 0 | 11 | 11 | 13 | m2 d1 a1 |
| Cina | 2 | 2 | 0 | 12 | 0 | 0 | 0 | 15 | m1 d1 a1 (Hong Kong) |
| Egitto | 2 | 2 | 0 | 6 | 0 | 4 | 1 | 12 | **0** |
| Marocco | 2 | 2 | 1 | 10 | 0 | 4 | 4 | 12 | m1 d1 c1 a1 |
| Norvegia | 2 | 2 | 0 | 8 | 0 | 0 | 0 | 15 | q1 c1 a1 |
| Perù | 2 | 2 | 0 | 9 | 0 | 0 | 0 | 9 | m1 c1 |
| Thailandia | 2 | 2 | 0 | 12 | 0 | 0 | 0 | 6 | m1 d1 q1 c1 a1 |
| Brasile | 1 | 1 | 0 | 8 | 0 | 6 | 0 | 5 | **0** |
| California | 1 | 1 | 0 | 7 | 0 | 5 | 0 | 5 | **0** |
| Canada | 1 | 1 | 0 | 9 | 0 | 5 | 0 | 5 | **0** |
| Croazia | 1 | 1 | 0 | 7 | 0 | 7 | 0 | 5 | **0** |
| Filippine | 1 | 1 | 0 | 5 | 0 | 3 | 0 | 6 | **0** |
| Turchia | 1 | 1 | 0 | 6 | 0 | 3 | 0 | 5 | m1 d1 a1 (Istanbul) |
| Scozia | 1 | 1 | 0 | 10 | 0 | 9 | 10 | 5 | m2 d1 a1 |
| Irlanda (+ del Nord) | 1 | 1 | 0 | 11 | 0 | 11 | 11 | 5 | a1 |
| Arabia Saudita, Borneo, Montenegro, Guatemala/Centro America, Florida, Bolivia | 1 ciascuno | 1 | 0 | 5-7 | 0 | 0-1 | 0-1 | 3-7 | 0 (Bolivia c1) |
| Costa Rica | 1 | 1 | 1 | 8 | 0 | 0 | 0 | 9 | c1 |
| Sri Lanka | 1 | 1 | 0 | 9 | 0 | 0 | 0 | 7 | c1 |
| Giordania | 1 | 1 | 0 | 7 | 0 | 0 | 0 | 7 | c1 |
| Islanda | 1 | 1 | 0 | 9 | 0 | 0 | 0 | 9 | q1 c1 a1 |
| Maldive | 1 | 1 | 0 | 6 | 2 | 0 | 0 | 5 | c1 |
| Weekend europei (Vienna, Praga, Budapest, Berlino, Amsterdam, Cracovia, Copenaghen, Vilnius, Transilvania, Bulgaria) | 1 ciascuno | 1 | 0 | 1-5 | 0 | 0 | 0 | 2-7 | **0** (Lisbona invece ha 4) |
| Tanzania | 0 | — | — | 5 | 3 | 5 | 0 | 4 | 0 |

Lettura: i Consigli coprono bene le grandi città (Tokyo, Bangkok, Roma, Parigi, Londra…) e lo Yucatán, ma **22 Paesi con viaggio non hanno nessun articolo**, e **«quando andare in X» esiste solo per Giappone e Thailandia** (più aurora). Italia (16 viaggi) e Francia (9) hanno solo Roma e Parigi.

## 3. Domanda di ricerca (OpenSEO)

**Non eseguita.** Il progetto OpenSEO (`Default`, nessun dominio) ha **1 credito** rimasto: la chiamata `get_keyword_metrics` su 60 parole chiave (Italia 2380, it) costava circa 25 crediti ed è stata rifiutata. Costo effettivo: 0 crediti. Per farla serve ricaricare il conto (openseo.so/pricing).

Lista pronta da lanciare (60 query), con la pagina che oggi le coprirebbe:

| Query | Pagina che c'è oggi |
|---|---|
| itinerario giappone 15 giorni / 2 settimane | sì (viaggio Giappone) |
| dove mangiare a tokyo, quando andare in giappone | sì |
| quanto costa un viaggio in giappone | **no** |
| cosa vedere in messico, itinerario messico 15 giorni | sì (Paese, Beach Life) |
| cenote messico, holbox, isla mujeres | sì (quali cenote, isole) |
| quando andare in messico (sargassi, uragani) | **no** articolo dedicato (solo calendario nella pagina Paese) |
| dove dormire a tulum / playa del carmen | **no** |
| quanto costa un viaggio in messico | **no** |
| quando andare in thailandia, isole thailandia quali scegliere | sì |
| quanto costa un viaggio in thailandia | **no** |
| viaggio islanda in tenda, itinerario islanda 10 giorni | sì |
| quando andare in islanda, quanto costa l'islanda | **no** (c'è aurora boreale) |
| itinerario marocco 10 giorni, deserto marocco | sì |
| quando andare in marocco | **no** |
| itinerario sri lanka 15 giorni, itinerario bali 15 giorni, gili | sì |
| quando andare in sri lanka / a bali | **no** |
| itinerario perù 15 giorni, machu picchu biglietti | sì (viaggio + meraviglia) |
| quando andare in costa rica | **no** |
| itinerario new york, dove dormire a new york | sì |
| itinerario giordania, petra biglietto | sì |
| itinerario egitto, crociera sul nilo | parziale (nessun articolo crociera sì/no) |
| visto india, visto cina | **no** pagina dedicata (solo scheda Paese) |
| quando andare alle maldive, maldive quale atollo | **no** (c'è «Sri Lanka o Maldive») |
| itinerario california, canada, scozia, irlanda, croazia, brasile | sì (viaggi) |
| dove mangiare / dormire a firenze, venezia, napoli, milano | **no** |
| dove dormire a holbox / bacalar | **no** |

## 4. Cosa hanno i blog di viaggio italiani che qui manca

Una sola ricerca web, senza scraping. Il sito ha già cose che molti non hanno: guida PDF per viaggio, mappe, calcolatore budget (`CalcolatoreBudget`), calendario mesi per Paese, «dove andare a <mese>» × 12, attrezzatura, chi sono, documenti nella scheda Paese. Mancano:
- **Newsletter** (nessuna iscrizione nel sito; i blogger italiani la usano per distribuire PDF e checklist).
- **Checklist / lista valigia scaricabile** per tipo di viaggio (c'è la pagina attrezzatura, non la lista stampabile).
- **Pagine «quanto costa un viaggio in X»** (una sola, India) e «visto per X».
- **Hub per Italia e Francia** (molti viaggi, pochi articoli di servizio).

## 5. I 15 pezzi mancanti che valgono di più

| # | Pezzo | Perché | Sforzo | Serve Rick? |
|---|---|---|---|---|
| 1 | **PDF spagnoli** (98 guide ES) | la lingua ES offre oggi il PDF italiano; lo strumento `tools/guida-pdf.cjs` c'è già | M (batch, ore di calcolo) | no |
| 2 | **«Il viaggio in breve» dei 13 viaggi top** (6 vuoti, 7 parziali) | è il blocco più personale della pagina e oggi è vuoto proprio dove si atterra | S per viaggio | **sì** |
| 3 | **Quando andare in X** per Messico, Islanda, Marocco, Sri Lanka, Bali/Indonesia, Costa Rica, Maldive, Perù, Egitto | query stagionali ad alto volume; i dati mesi sono già in `paesi-mesi/` | S-M ciascuno | no (meglio con una frase di Rick) |
| 4 | **Quanto costa un viaggio in X** (Giappone, Messico, Thailandia, Islanda, Perù) | solo India esiste; 89 viaggi senza budget totale | M ciascuno | **sì** (spese reali) |
| 5 | Ricordi delle **17 destinazioni visitate senza esperienza** (11 Messico, Tanzania, Maldive, Hakuba) | buco segnalato a novembre e mai chiuso | S | **sì** |
| 6 | **Giudizio sulle 230 esperienze «da verificare»** | è il segnale «la rifarei/imperdibile» che distingue il sito | S (una sessione di 1-2 ore con Rick, elenco a scelta multipla) | **sì** |
| 7 | **Articoli per i 22 Paesi senza consigli** — prima Egitto (crociera sul Nilo sì o no, Il Cairo dove dormire), Brasile, Croazia, Filippine, California, Canada | coprono viaggi lunghi già pubblicati | M ciascuno | in parte |
| 8 | **Italia e Francia**: dove mangiare/dormire a Firenze, Venezia, Napoli, Milano; Provenza/Loira | 25 viaggi con solo Roma e Parigi coperti | M | **sì** (alloggi e locali veri mancano in quasi tutte le note) |
| 9 | **Riallineare i prezzi «2025»** (71 righe) a gennaio 2027 | tariffe nuove dal 1° gennaio; data visibile = credibilità | M | no |
| 10 | **Dove dormire a Tulum / Playa del Carmen / Holbox / Bacalar** | completa il cluster Yucatán appena pubblicato | S-M | in parte (Rick ha alloggi noti per Holbox e Tulum) |
| 11 | **Ricordi nei viaggi a voce di guida** (Hokkaido, India del Sud, Svizzera in van, Okinawa, Due Irlande, Marocco imperiali, Sumatra, Dolomiti) | prima persona quasi assente; è la differenza dai siti di guide | S per viaggio | **sì** |
| 12 | **Testi «dove mangiare/dormire» nelle destinazioni** di Giappone (14/11), Inghilterra (11/11), Irlanda (11/11), Scozia (9/10), Croazia, Brasile, California, Canada | campi vuoti in 95+52 schede | M | no (ricerca), meglio con Rick |
| 13 | **Newsletter** con PDF come incentivo | il PDF è già il miglior «lead magnet» del sito | M (tecnico + privacy) | no |
| 14 | **Visto e ingresso** come pagine proprie (India, Cina, Egitto, Stati Uniti/ESTA, Arabia Saudita) | query di servizio frequenti; dati già nelle schede Paese | S ciascuna | no |
| 15 | **Foto dei giorni mancanti** (Corcovado, Alpine Route, Sumatra G13) e **150 esperienze senza foto** (Indonesia 16, India 16, Giappone 14, Messico 13, Inghilterra 13, Egitto 12) | ultimo buco visivo | M | **sì** (archivio SanDisk) |

Da notare: il viaggio Messico island hopping non ha ancora PDF IT/EN (in lavorazione in questa sessione).

## 6. Domande per Rick

1. **Viaggi top, «Il viaggio in breve»**: per Lofoten, Islanda, Marocco, Messico Beach Life, Lapponia, Tromsø: perché l'hai scelto, cosa cercavi, le tre esperienze più belle, cosa cambieresti, a chi lo consigli (una riga ciascuna).
2. **Budget**: per i viaggi più cercati (Giappone, Messico, Thailandia, Islanda, Perù, Bali) ricordi la spesa totale a persona, anche a grandi linee (voli esclusi o inclusi)?
3. **Messico**: hai ricordi di Città del Messico, Oaxaca, Puebla, Puerto Escondido, Pátzcuaro, La Paz, Bahía Magdalena, Loreto, Todos Santos, Los Cabos? Basta un posto e un piatto per ognuno.
4. **Tanzania** (Ngorongoro, Tarangire, Zanzibar) e **Maldive** (Malé sud/Vaavu, Baa/Hanifaru), **Hakuba**: c'eri? un ricordo per ciascuno.
5. **Esperienze da verificare (230)**: ti mando l'elenco per Paese con quattro caselle (imperdibile / la rifarei / bella non essenziale / non fatta): ti va di spuntarle?
6. **Italia e Francia**: per Firenze, Venezia, Napoli, Milano, Torino, Provenza, Loira: dove hai dormito e un ristorante che consiglieresti?
7. **Viaggi senza prima persona** (Hokkaido, India del Sud, Svizzera in van, Okinawa, Irlanda, Marocco città imperiali, Sumatra, Dolomiti): un momento che ricordi per ciascuno?
8. **Classic Japan**: la Tateyama Kurobe Alpine Route l'hai fatta? (se no, il giorno 6 va riformulato).
9. **Costa Rica**: di che anno era il viaggio di novembre?
10. **Jaipur**: l'hotel era il Pearl Palace Heritage?
11. **Holbox, Tulum, Bacalar**: gli alloggi dove sei stato li consiglieresti in un articolo «dove dormire»?
12. **Foto**: sull'archivio SanDisk ci sono scatti di Corcovado, Alpine Route, Padang/Sumatra, e delle esperienze in Indonesia, India, Giappone, Egitto?
13. **Newsletter**: la vuoi? Con che ritmo (mensile) e con il PDF come regalo d'iscrizione?
14. **Domande ricordi di dicembre**: 319 su 442 sono ancora aperte e 55 viaggi non ne hanno nessuna. Preferisci rispondere a voce, un viaggio alla volta?

---
Script e dati: `/private/tmp/claude-501/s/374315668968/scratchpad/` (`dump.mjs`, `an.py`, `an.out`, `viaggi.json`, `paesi.json`; temporanei).
