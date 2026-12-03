# MEMORY.md — Memória de Erros, Diagnósticos e Correções | CBE

> **Regra de uso:** Consultar este arquivo antes de planejar pautas, escrever copys ou programar qualquer peça visual. Toda correção de rota feita durante o trabalho deve ser registrada aqui para não repetir erros.

---

## 1. Diagnóstico do Instagram Atual (`@cbe.eng`)

O feed atual **não serve de base visual ou editorial**. Mesmo nos posts mais recentes onde houve tentativa de mudança (prédio noturno, post de NR-10 com ferramentas, carregador veicular), a ausência de um sistema definido gerou inconsistência.

### Onde erramos e por que não funciona

1. **Ausência de Padrão Visual (Efeito Colcha de Retalhos)**
   - *O que aconteceu:* Mistura de estilos incompatíveis no mesmo feed (templates de curva branca/vermelha, fundo preto de varejo, vermelho chapado, dourado festivo, colagens em mosaico, verde/amarelo, azul escuro).
   - *Por que não funciona:* Quem entra no perfil não reconhece uma assinatura da CBE. A marca parece desorganizada e sem direção criativa.

2. **Estética de Varejo Barato em Empresa de Engenharia Pesada**
   - *O que aconteceu:* Post de Black Friday com caixas vermelhas de preço/desconto e estética promocional agressiva.
   - *Por que não funciona:* A CBE atende indústrias, subestações e obras complexas. Comunicação de varejo/liquidação destrói a percepção de valor para decisores B2B (gerentes industriais, engenheiros e síndicos).

3. **Excesso de Datas Comemorativas Genéricas**
   - *O que aconteceu:* Grande volume de posts de Finados, Natal, Ano Novo, Dia dos Pais, 7 de Setembro e Aniversário de Uberlândia (com fotos turísticas e fontes cursivas).
   - *Por que não funciona:* Ocupam espaço nobre do grid, não demonstram competência técnica, não educam o cliente e não geram pedidos de orçamento.

4. **Templates Rígidos ("Cara de Panfleto / PowerPoint")**
   - *O que aconteceu:* Série de posts com curva branca/vermelha fixa, logo grande no topo e rodapé azul cheio de contatos espremendo a foto da obra.
   - *Por que não funciona:* O logo e a moldura roubam a atenção do conteúdo, a foto técnica perde força e o usuário passa direto porque já identifica visualmente como "propaganda genérica".

5. **Elementos Artificiais (Banco de Imagem, 3D Genérico e PNG Recortado)**
   - *O que aconteceu:* Uso de modelo de banco de imagem apontando ("4 Vantagens"), casinha 3D isométrica de energia solar e ferramentas recortadas flutuando sobre fundo azul.
   - *Por que não funciona:* Passa sensação de amadorismo e distância da engenharia real. Engenharia exige prova concreta (obra, painel, medição, norma).

6. **Quebra da Paleta 80/15/5, Tipografia e Sobriedade**
   - *O que aconteceu:* Fundo 100% vermelho (wallbox), título amarelo sobre foto solar, fontes manuscritas em feriados e uso de emojis na bio.
   - *Por que não funciona:* O vermelho da CBE (`#E00A17`) é acento (5%), não fundo inteiro. Cores e fontes aleatórias enfraquecem a identidade.

---

## 2. Regras de Ouro Extraídas do Diagnóstico (O que Nunca Mais Repetir)

- **Nunca** usar o feed atual do `@cbe.eng` como referência de layout, cor ou pauta.
- **Nunca** publicar datas comemorativas genéricas (Finados, Natal, Dia dos Pais, etc.) sem conexão técnica real — e mesmo assim, evitar no feed principal.
- **Nunca** fazer arte com estética de varejo/Black Friday, caixas de preço ou poluição de rodapé com telefones em todo post.
- **Nunca** usar PNG recortado flutuando, ilustração 3D genérica ou foto de banco de imagem com pessoas posando.
- **Nunca** usar vermelho `#E00A17` como fundo chapado ou inventar cores fora da paleta 80/15/5 (como amarelo ou verde).
- **Sempre** manter o processo estruturado com calma: primeiro consolidar método e sistema, depois produzir dentro do padrão editorial.

---

## 3. Log de Correções e Aprendizados Contínuos

- **[03/12/2026]** Não pular etapas: estruturar o processo, entender os erros históricos e consolidar a base documental (`AGENT.md` + `MEMORY.md`) antes de iniciar a produção em série.
- **[03/12/2026]** Os posts recentes do `@cbe.eng` foram tentativas válidas de sair do padrão antigo, mas falharam por falta de regra fechada — a partir de agora, toda peça nasce estritamente do `cbe-brand-guidelines` e deste `MEMORY.md`.
- **[03/12/2026]** Hierarquia oficial de referências definida: **1. MONO Mídia (e clientes como Silcar e Tucci)** > **2. WAGO Brasil** (aproveitar closes técnicos de conexão/painel e comparativos problema/solução; descartar visual de catálogo) > **3. Pinterest** (aproveitar matemática financeira de solar/gerador e grid técnico sutil; descartar estética de varejo/Black Friday, 3D de IA, PNG recortado e pílulas decorativas).
- **[03/12/2026]** **Correção visual crítica (Degradês e Recorte/Integração):** Evitar degradês azulados chapados sobre a foto inteira. Trabalhar com fundo sólido texturizado (`#0B0D12` ou `#F2EFE9`) e integrar/recortar o quadro elétrico suavemente na composição (`mask-image` / enquadramento fechado), **eliminando a bagunça de oficina/bancada** (caixas, fios soltos, plástico) nas bordas e no topo da foto.
- **[03/12/2026]** **Correção de Assets (Menos é Mais):** Manter o `brand-kit/` enxuto apenas com os essenciais (`cbe-arco-seamless-duplo.svg`, `cbe-linha-tecnica-claro/escuro.svg`, `cbe-marcas-registro.svg`, `cbe-grid-tecnico.svg`, `cbe-mira-tecnica.svg`, `cbe-grain-overlay.svg`). Evitar excesso de elementos gráficos (circuitos, faixas, selos decorativos).
- **[03/12/2026]** **Regra de Composição com Foto de Quadro:** Nunca jogar texto diretamente sobre fios/componentes onde o texto fica ilegível. **Cortar/enquadrar somente o quadro elétrico** em um bloco limpo (menor) sobre **fundo preto sólido (`#0B0D12`)**, deixando espaço livre no fundo preto para a escrita respirar com 100% de contraste.
- **[03/12/2026]** **Regra de Fotografia Editorial + Seamless Real (Referência MONO):** Toda foto gerada ou enquadrada deve ter **espaço negativo reservado para o texto** (nada de objeto no centro brigando com a manchete). Quando usar Seamless entre slides, fazer **elementos reais da cena (equipamento, planta, medidor, painel) atravessarem a costura entre Slide A e Slide B**, criando continuidade lógica de prancha editorial.
- **[03/12/2026]** **Regra da Capa Exclusiva:** A **Capa (Slide 01) nunca faz Seamless**. Ela precisa funcionar 100% sozinha no grid do feed. O Seamless entra apenas no miolo (a partir do Slide 02) e somente quando faz sentido na narrativa.
- **[03/12/2026]** **Proibição de Moldura em Qualquer Slide e Uso de Fotos do Acervo:**
  - **Proibido** colocar fotos dentro de caixinhas/molduras com bordas em **qualquer** slide (capa ou miolo). A imagem precisa ser o próprio ambiente do slide (*full-bleed* ou integrada no fundo sólido com espaço negativo).
  - **Regra para fotos reais com fundo bagunçado:** Não jogar a foto bruta com caixinha no post. Quando o ambiente da foto de oficina/campo atrapalhar, usar a foto real como **referência para gerar uma imagem limpa no Google Flow** mantendo o equipamento real e reservando espaço negativo para o texto.
  - **Variação obrigatória:** Nunca repetir fundo preto seco em sequência; alternar **Off-White (`#F4EFE6`)**, **Navy (`#0B1F44`)**, **Preto (`#020202`/`#0B0D12`)** e **Full-Bleed**.
- **[03/12/2026]** **Anatomia Oficial de Assinatura na Capa (Slide 01):**
  - **Topo esquerdo:** Tagline da marca (`SOLUÇÕES EM SISTEMAS DE ENERGIA`).
  - **Borda esquerda vertical:** `@cbe.eng` rotacionado (`writing-mode: vertical-rl; transform: rotate(180deg)`).
  - **Rodapé esquerdo (quando houver dado/notícia):** `Fontes: ...` discreto dando lastro documental.
  - **Rodapé centro:** Logo CBE (`cbe-logo-horizontal-escuro.png` ou `claro.png`) centralizada com destaque limpo.
  - **Rodapé direito:** `Swipe ->` indicando carrossel.
- **[03/12/2026]** **Padrão Ouro Validado (Carrossel 01 — `2026-12-post-01-tarifa-hora-certa`):**
  - *Capa:* Full-bleed sem moldura, título `9.8cqw` sem hífen quebrado, subtítulo reforçado (`3.4cqw`), `Fontes:` na extrema base abaixo da logo.
  - *Proporções Google Flow:* Usar `4:5` vertical para slide único/moldura periférica; usar `16:9` horizontal para Pares Seamless do miolo (cortado ao meio) ou cena lateral (equipamento de um lado + parede limpa do outro).
  - *Alternância de fundos:* Intercalar Carvão/Preto (`#020202`/`#0B0D12`) com Off-White editorial (`#F4EFE6`), fechando no Off-White com Linha Técnica Clara.
