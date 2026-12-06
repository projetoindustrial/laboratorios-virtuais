# Laboratórios Virtuais

> **Aviso:** as pendências deste projeto agora são mantidas no repositório central `projetoindustrial/backlog` (privado), no arquivo `projetos/laboratorios-virtuais.md`. Atualize lá, não aqui.

Catálogo de **50 referências de simulação e laboratórios virtuais** em engenharia, eletrônica, robótica, automação, processos e controle. Feito para consulta no celular.

**Site:** https://projetoindustrial.github.io/laboratorios-virtuais/

Faz parte do Projeto Industrial. Projeto irmão: [Bancada Industrial](https://projetoindustrial.github.io/umi/) (569 itens, com triagem de licenças).

## O que o site faz

- **Capa com as 8 áreas.** Os ícones aparecem em ordem sorteada a cada abertura. Tocar em um filtra a lista por aquela área; tocar de novo volta para todos.
- **Me surpreenda.** Sorteia um item, leva até ele e o destaca.
- **Busca** por nome, tema ou descrição.
- **Categorias e filtros.** Chips de categoria e o filtro "Salvos".
- **Favoritos.** A estrela de cada card guarda o item neste aparelho (`localStorage`). Nada é enviado a servidor.
- **Embaralhar.** Nova ordem aleatória da lista.
- **Dois padrões de card.** Itens com imagem de capa (`og:image`) mostram um banner; itens só com favicon, logotipo ou sem imagem usam um card compacto com miniatura quadrada ou a inicial.
- **Sem JavaScript.** A lista completa por categoria fica num bloco `<noscript>`.
- **Modo claro e escuro** automáticos.

## Categorias

| Id | Área |
|----|------|
| A | Experiências 3D e engenharia industrial |
| B | Eletrônica e circuitos |
| C | Mecânica e mecanismos |
| D | Engenharia química e processos |
| E | Física e ciências |
| F | Robótica e simulação avançada |
| G | Automação, PLC e plantas virtuais |
| H | Controle de processos |

## Arquivos

| Arquivo | Para que serve |
|---------|----------------|
| `index.html` | O site inteiro (HTML, CSS e JS em um arquivo). Os itens ficam na lista `ITEMS`. |
| `covers.json` | Mapa `número do item → URL da imagem`. O site o lê ao abrir; sem ele, usa só as imagens embutidas. |
| `gerar_covers.py` | Abre cada site e grava o `covers.json` com a `og:image` declarada. |
| `atualizar_estaticos.py` | Regenera o CSV e o bloco sem JavaScript a partir de `ITEMS`. |
| `laboratorios-virtuais.csv` | A lista em CSV (UTF-8), linkada no rodapé. |
| `og-image.png` | Imagem de compartilhamento (1200×630). |
| `BACKLOG.md` | Pendências e decisões em aberto. |

## Como atualizar

### Adicionar ou editar um item

Edite a lista `ITEMS` no `index.html`. Cada item é uma linha:

```js
[número, "Nome", "A", "https://site.exemplo/", "Descrição em português.", "Tema 1 · Tema 2", false],
```

Campos, na ordem: número único, nome, id da categoria (A a H), URL oficial, descrição, temas separados por " · " e uma marca reservada (`true`/`false`, hoje não aparece na tela). Se criar uma categoria nova, inclua também em `CATS` e em `PH_HUE`, e acrescente o ícone e o nome curto em `ICONS` e `TILE_LBL` para ela aparecer na capa.

Depois rode, na pasta do projeto:

```
python atualizar_estaticos.py
```

Isso mantém o CSV e a versão sem JavaScript iguais à lista. O rodapé e o texto da capa mencionam "50 referências": ajuste se o total mudar.

### Atualizar as imagens de capa

```
python gerar_covers.py
```

Precisa de internet e grava `covers.json` ao lado do script. Itens que o site não declara imagem ficam `null` e usam o card compacto. Faça o commit do `covers.json` junto com o `index.html`.

Imagens que parecem favicon, ícone ou logotipo (pelo nome do arquivo) vão para o card compacto, mesmo estando no `covers.json`.

### Publicar

O site é estático e roda no GitHub Pages direto da raiz do repositório. Publicar é fazer commit na branch principal.

## Privacidade e limites

- Sem cookies, sem análise de acesso e sem scripts de terceiros. A única chave guardada no aparelho é a dos favoritos (`lv_favs`).
- As capas são carregadas dos sites de origem (sem enviar o endereço de referência). Se um site tirar a imagem do ar, o card mostra a inicial no lugar.
- Os links são referências para exploração. Nem todos foram testados em todas as funções, versões ou regiões, e alguns exigem cadastro, plano pago ou instalação.
- Para uso em engenharia, valide modelos e resultados com documentação técnica e profissionais habilitados. Simuladores didáticos não substituem ferramentas validadas.

## Licença

Ainda não definida. Os nomes, marcas e imagens dos sites listados pertencem aos respectivos donos.
