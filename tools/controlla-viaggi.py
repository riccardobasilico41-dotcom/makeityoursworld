#!/usr/bin/env python3
"""Controlli automatici sui 98 viaggi (it/en/es).

1. Durata: il numero di giorni dichiarato in «Durata» è uguale nelle tre lingue, è coperto
   dai giorni elencati (### Giorno N, con gli intervalli tipo «Giorno 2-4») e coincide con
   il numero di giorni scritto nel titolo, se il titolo ne indica uno.
2. Espressioni vietate nel testo visibile: cassa comune e simili, «coordinatore», la frase
   sulle voci vuote del budget, «nome non annotato». Le sezioni di lavoro che non vanno in
   pagina («Materiale grezzo», note di redazione) non contano.
3. «Il mio viaggio»: l'intestazione «Periodo del viaggio» può essere piena solo se
   docs/viaggi-inventario.md dà al viaggio una certezza ALTA o MEDIA.

Uso: python3 tools/controlla-viaggi.py   (esce con 1 se trova problemi)
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
CARTELLE = {
    'it': RADICE / 'src/content/viaggi',
    'en': RADICE / 'src/content/i18n/en/viaggi',
    'es': RADICE / 'src/content/i18n/es/viaggi',
}
GIORNO = {'it': r'Giorno', 'en': r'Day', 'es': r'D[ií]a'}
PAROLA_GIORNI = {'it': r'giorni', 'en': r'days', 'es': r'd[ií]as'}
NUMERI = {
    'due': 2, 'tre': 3, 'quattro': 4, 'cinque': 5, 'sei': 6, 'sette': 7, 'otto': 8, 'nove': 9, 'dieci': 10,
    'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'dos': 2, 'cuatro': 4, 'cinco': 5, 'seis': 6, 'siete': 7, 'ocho': 8, 'nueve': 9, 'diez': 10,
}
VIETATE = [
    r'cassa comune', r'common kitty', r'shared kitty', r'common fund', r'fondo com[uú]n', r'caja com[uú]n',
    r'\bcoordinat(ore|rice|or)\b', r'\bcoordinador(a)?\b',
    r"dove non c'è un dato affidabile", r"where there's no reliable figure", r'donde no hay un dato fiable',
    r'nome non annotato', r'name not (noted|recorded)', r'nombre no anotado',
]
# sezioni di lavoro, non pubblicate
SEZIONI_NASCOSTE = re.compile(
    r'^## (Materiale grezzo|Raw (material|notes)|Material (en )?bruto|Foto/media|Tag)\b', re.I
)
RIGHE_NASCOSTE = re.compile(r'^\*\*(Note di redazione|Nota su questa bozza|Stato bozza)|^\*\*Note', re.I)


def testo_visibile(md: str) -> str:
    righe, nascosto = [], False
    for r in md.split('\n'):
        if r.startswith('## '):
            nascosto = bool(SEZIONI_NASCOSTE.match(r)) or 'bozza' in r.lower() or 'draft' in r.lower() or 'borrador' in r.lower()
        if nascosto or RIGHE_NASCOSTE.match(r):
            continue
        righe.append(r)
    return '\n'.join(righe)


def intestazione(md: str, etichetta: str) -> str | None:
    m = re.search(rf'^\*\*{etichetta}:\*\*[ \t]*(.*)$', md, re.M)
    return m.group(1).strip() if m else None


def giorni_dichiarati(md: str, lingua: str) -> int | None:
    durata = intestazione(md, 'Durata') or ''
    m = re.search(rf'(\d+)\s*{PAROLA_GIORNI[lingua]}', durata, re.I)
    return int(m.group(1)) if m else None


def giorni_elencati(md: str, lingua: str) -> int:
    totale = 0
    for a, b in re.findall(rf'^### {GIORNO[lingua]} (\d+)(?:\s*[-–]\s*(\d+))?\b', md, re.M):
        totale += (int(b) - int(a) + 1) if b else 1
    return totale


def giorni_nel_titolo(md: str, lingua: str) -> int | None:
    titolo = md.split('\n', 1)[0]
    m = re.search(rf'\b(\d+|{"|".join(NUMERI)})\s+{PAROLA_GIORNI[lingua]}\b', titolo, re.I)
    if not m:
        return None
    v = m.group(1).lower()
    return int(v) if v.isdigit() else NUMERI[v]


def certezze_inventario() -> dict[str, str]:
    certezze: dict[str, str] = {}
    for riga in (RADICE / 'docs/viaggi-inventario.md').read_text(encoding='utf-8').split('\n'):
        celle = [c.strip() for c in riga.strip().strip('|').split('|')]
        if len(celle) >= 6 and re.fullmatch(r'[0-9a-z-]+', celle[0] or '') and celle[0] != 'slug':
            certezze[celle[0]] = celle[5].upper()
    return certezze


def main() -> int:
    problemi: list[str] = []
    certezze = certezze_inventario()
    for file_it in sorted(CARTELLE['it'].glob('*.md')):
        nome = file_it.name
        slug = re.sub(r'^\d+-', '', file_it.stem)
        testi = {}
        for lingua, cartella in CARTELLE.items():
            f = cartella / nome
            if not f.exists():
                problemi.append(f'{nome} [{lingua}]: file mancante')
                continue
            testi[lingua] = f.read_text(encoding='utf-8')

        # 1. durata
        dichiarati = {l: giorni_dichiarati(t, l) for l, t in testi.items()}
        valori = {v for v in dichiarati.values() if v is not None}
        if len(valori) > 1:
            problemi.append(f'{nome}: durata diversa tra le lingue {dichiarati}')
        for l, t in testi.items():
            d = dichiarati[l]
            elencati = giorni_elencati(t, l)
            if d is not None and elencati and elencati != d:
                problemi.append(f'{nome} [{l}]: «Durata» dice {d} giorni, ne sono elencati {elencati}')
            nel_titolo = giorni_nel_titolo(t, l)
            if d is not None and nel_titolo is not None and nel_titolo != d:
                problemi.append(f'{nome} [{l}]: il titolo dice {nel_titolo} giorni, «Durata» {d}')

        # 2. espressioni vietate
        for l, t in testi.items():
            visibile = testo_visibile(t)
            for vietata in VIETATE:
                m = re.search(vietata, visibile, re.I)
                if m:
                    problemi.append(f'{nome} [{l}]: espressione da togliere «{m.group(0)}»')

        # 3. «Il mio viaggio» solo con una fonte in inventario
        certezza = next((v for k, v in certezze.items() if k == slug or slug.startswith(k) or k.startswith(slug)), None)
        for l, t in testi.items():
            periodo = intestazione(t, 'Periodo del viaggio')
            if periodo and not (certezza and (certezza.startswith('ALTA') or certezza.startswith('MEDIA'))):
                problemi.append(f'{nome} [{l}]: «Il mio viaggio» pieno ({periodo[:50]}…) ma l\'inventario dà {certezza or "nessuna riga"}')

    for p in problemi:
        print(p)
    print(f'\n{len(problemi)} problemi su {len(list(CARTELLE["it"].glob("*.md")))} viaggi')
    return 1 if problemi else 0


if __name__ == '__main__':
    sys.exit(main())
