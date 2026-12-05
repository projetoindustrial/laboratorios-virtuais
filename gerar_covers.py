#!/usr/bin/env python3
"""Gera covers.json: número do item -> og:image declarada pelo site.

Lê as URLs direto do index.html, abre cada site, procura og:image (ou
twitter:image), confere se a imagem responde e grava covers.json.
Itens sem imagem ficam como null e o site mostra o placeholder da categoria.

Uso (no seu computador, com internet):
    python gerar_covers.py
Depois faça commit do covers.json junto com o index.html.
"""
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin

UA = "Mozilla/5.0 (compatible; LaboratoriosVirtuais/1.0)"
TIMEOUT = 20
KEYS = ("og:image", "og:image:secure_url", "twitter:image", "twitter:image:src")


class MetaParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.found = {}

    def handle_starttag(self, tag, attrs):
        if tag != "meta":
            return
        a = {k.lower(): (v or "") for k, v in attrs}
        key = (a.get("property") or a.get("name") or "").lower()
        if key in KEYS and a.get("content"):
            self.found.setdefault(key, a["content"])


def pick_image(html, base_url):
    parser = MetaParser()
    parser.feed(html)
    for key in KEYS:
        if key in parser.found:
            return urljoin(base_url, parser.found[key].strip())
    return None


def read_items(index_path):
    text = Path(index_path).read_text(encoding="utf-8")
    rows = re.findall(r'\[(\d+),"([^"]+)","[A-H]","(https?://[^"]+)"', text)
    return [(int(n), name, url) for n, name, url in rows]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return urllib.request.urlopen(req, timeout=TIMEOUT)


def image_ok(url):
    try:
        with get(url) as r:
            return r.status == 200 and r.headers.get_content_type().startswith("image/")
    except Exception:
        return False


def main():
    here = Path(__file__).resolve().parent
    items = read_items(here / "index.html")
    if not items:
        sys.exit("Nenhum item encontrado em index.html")
    covers, sem_imagem = {}, []
    for n, name, url in items:
        img = None
        try:
            with get(url) as r:
                html = r.read(600_000).decode("utf-8", "ignore")
                img = pick_image(html, r.geturl())
        except Exception as e:
            print(f"{n:02d} {name}: erro ao abrir o site ({e.__class__.__name__})")
        if img and not image_ok(img):
            print(f"{n:02d} {name}: imagem declarada não respondeu ({img})")
            img = None
        covers[str(n)] = img
        if img is None:
            sem_imagem.append(f"{n:02d} {name}")
        else:
            print(f"{n:02d} {name}: {img}")
    (here / "covers.json").write_text(
        json.dumps(covers, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"\nCom imagem: {len(items) - len(sem_imagem)} | Sem imagem: {len(sem_imagem)}")
    for linha in sem_imagem:
        print("  sem imagem:", linha)


if __name__ == "__main__":
    main()
