#!/usr/bin/env python3
"""Mantém em dia os arquivos derivados da lista ITEMS do index.html.

Regenera, a partir do index.html:
  - laboratorios-virtuais.csv
  - o bloco <noscript> com a lista por categoria (entre os marcadores
    <!-- lv:noscript:inicio --> e <!-- lv:noscript:fim -->)

Uso (na pasta do projeto, sem argumentos):
    python atualizar_estaticos.py

Rode depois de adicionar, remover ou editar itens em ITEMS. É idempotente.
"""
import csv
import html
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
INDEX = AQUI / "index.html"
COMO = {"web": "no navegador", "app": "instalar", "matlab": "precisa de MATLAB"}
INI, FIM = "<!-- lv:noscript:inicio -->", "<!-- lv:noscript:fim -->"


def ler(texto):
    cats = dict(re.findall(r'\{id:"(\w)", name:"([^"]+)"\}', texto))
    i = texto.index("const ITEMS = [") + len("const ITEMS = [")
    j = texto.index("\n];", i)
    itens = [json.loads(l.strip().rstrip(",")) for l in texto[i:j].strip().splitlines() if l.strip().startswith("[")]
    return cats, itens


def main():
    texto = INDEX.read_text(encoding="utf-8")
    cats, itens = ler(texto)

    with open(AQUI / "laboratorios-virtuais.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["numero", "nome", "categoria", "url", "descricao", "temas", "como_roda"])
        for n, nome, c, url, desc, temas, *_ in itens:
            w.writerow([n, nome, cats[c], url, desc, temas, COMO.get(_[1] if len(_) > 1 else None, "")])

    partes = [INI, "<noscript><h2>Referências por categoria</h2>"]
    for c, cn in cats.items():
        partes.append(f"<h3>{html.escape(cn)}</h3><ul>")
        for n, nome, cc, url, desc, temas, *_ in itens:
            if cc == c:
                como = COMO.get(_[1] if len(_) > 1 else None)
                sufixo = f" ({como})" if como else ""
                partes.append(f'<li><a href="{html.escape(url)}" rel="noopener noreferrer">{html.escape(nome)}</a>: {html.escape(desc)}{html.escape(sufixo)}</li>')
        partes.append("</ul>")
    partes.append("</noscript>")
    partes.append(FIM)
    bloco = "\n  ".join(partes)

    if INI in texto:
        novo = re.sub(re.escape(INI) + r".*?" + re.escape(FIM), lambda m: bloco, texto, flags=re.S)
    else:
        novo = re.sub(r"<noscript><h2>Referências por categoria</h2>.*?</noscript>", lambda m: bloco, texto, count=1, flags=re.S)
    if novo != texto:
        INDEX.write_text(novo, encoding="utf-8")
    print(f"{len(itens)} itens em {len(cats)} categorias: CSV e bloco sem JavaScript atualizados.")


if __name__ == "__main__":
    main()
