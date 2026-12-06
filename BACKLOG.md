# Backlog

> **Aviso:** as pendências deste projeto agora são mantidas no repositório central `projetoindustrial/backlog` (privado), no arquivo `projetos/laboratorios-virtuais.md`. Atualize lá, não aqui. Este arquivo ficou como cópia de 06/12/2026.

Pendências do Laboratórios Virtuais e das ligações com os projetos irmãos. Registrado em 06/12/2026. Marque `[x]` ao concluir e anote a data.

Regra do catálogo: **fica em 50 itens**. Para entrar um, sai outro, pelo mesmo critério: simulador que a pessoa explora com interface direta, leve, pensado para celular. Fica de fora o que for motor ou biblioteca sem interface, instalação pesada ou descrição vaga.

## Prioridade alta

- [ ] **Imagens dos 11 itens novos.** Eles estão sem capa e aparecem como card compacto com a inicial. Rodar `python gerar_covers.py` com internet, conferir o resultado e fazer commit do `covers.json`.
- [ ] **Verificar os 9 itens novos que só vêm do catálogo da Bancada:** XMI-MSIM, FreeSim, EMSO, Dyssol-open, ReactorApp, Scilab / Xcos, COSTEP, Recycle Reactor Digital Twin e Kinetix. Conferir link, descrição, licença e como roda (navegador ou instalação). Já verificados na web: Virtual FTIR Spectrometer e IndPenSim.
- [ ] **Aprovar e mesclar o PR #13 da Bancada Industrial** (`projetoindustrial/umi`): acrescenta o link para este site no bloco "Veja também" e sobe o cache do app para `umi-v29`.

## Prioridade média

- [ ] **Mostrar "como roda" em cada card** (no navegador, instalar, precisa de MATLAB) e criar o filtro correspondente. Vários itens novos exigem instalação, e o foco do site é o celular.
- [ ] **Reavaliar o peso de itens que exigem instalação** (EMSO, Dyssol-open, ReactorApp, IndPenSim, entre outros), se o foco no celular for mantido.
- [ ] **Filtros por custo:** gratuito, com cadastro, pago. Falta levantar o dado dos 50 sites.
- [ ] **Verificar os 50 links** com um script e mostrar a data da última checagem.
- [ ] **Ligar os dois catálogos:** colocar o código UMI na descrição dos itens vindos da Bancada (por exemplo UMI-051 no Virtual FTIR Spectrometer).
- [ ] **Decidir o Physion:** hoje está em Mecânica e mecanismos; também poderia ir para Física e ciências.
- [ ] **Confirmar os itens com logotipo no card compacto** (Tinkercad, CircuitLab, WebGL Fluid Simulation) ou voltar a dar banner a algum deles.

## Prioridade baixa

- [ ] **Favicon e app instalável (PWA):** ícone do site, manifesto, cor da barra e funcionamento offline básico.
- [ ] **Licença do repositório.** Ainda não definida.
- [ ] **Risco das capas externas:** as imagens vêm dos sites de origem e podem sumir. Avaliar guardar cópias reduzidas, respeitando as licenças.
- [ ] **Candidato fora da Bancada:** `ir.cheminfo.org` (laboratório virtual de espectroscopia no infravermelho, no navegador). Entraria no lugar de algum item mais fraco.
- [ ] **Miniaturas de favicon pequenas** (16 px) ficam serrilhadas no card compacto. Trocar por ícones de 256 px quando houver.

## Na Bancada Industrial (outro repositório)

A recomendação completa está em `RECOMENDACAO_REFORMULACAO_UMI.md`, entregue na conversa de 06/12/2026. Os pedidos de mudança abaixo estão abertos e esperam aprovação, na ordem #13, #14, #15 e #16 (cada um parte do anterior).

- [ ] **PR #13:** link para este site no bloco "Veja também".
- [ ] **PR #14:** bloco "O que é a Bancada Industrial?", rótulos diretos ("Funcionam sozinhas") e filtros fora do cabeçalho fixo.
- [ ] **PR #15:** lista com descrição como vista padrão e referências citadas separadas das ferramentas.
- [ ] **PR #16:** fichas incompletas fora das contagens e atalhos "Achar uma norma" e "Aprender com simuladores".
- [ ] Regenerar `data.json`, as páginas de `catalogo/` e o README com as novas contagens (os PRs mexem só no app).
- [ ] Levar o "Me surpreenda" para a Bancada. Adiado de propósito: é um app com cache próprio e muito mais dados.

## Concluído

- [x] Remoção da numeração dos cards, ordem aleatória e botão Embaralhar.
- [x] Capa com as 8 áreas interativas, "Me surpreenda", favoritos e filtro "Salvos".
- [x] Dois padrões de card: banner e compacto.
- [x] Imagem de compartilhamento e metatags Open Graph.
- [x] Versão sem JavaScript, CSV, cor da barra do celular e links para os projetos irmãos.
- [x] Separação de Física e Mecânica.
- [x] Troca de 11 itens (sai DWSIM e outros pesados; entram 11 simuladores da Bancada).
- [x] README completo e `atualizar_estaticos.py`.
