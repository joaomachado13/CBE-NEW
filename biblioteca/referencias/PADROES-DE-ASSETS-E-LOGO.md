# Padrões de Assets, Aplicação de Logo e Kit de Produção | CBE

> Baseado na hierarquia oficial (**1. MONO e Clientes -> 2. WAGO -> 3. Pinterest**) e nas diretrizes do `DESIGN.md`.

---

## 1. Como as Referências Aplicam a Logo (e Como a CBE Deve Aplicar)

### O que observamos na MONO, Silcar e Mo Araújo
1. **Logo nunca briga com a manchete:** Nada de logo gigante no canto superior ou faixa de rodapé cheia de telefones e e-mails.
2. **Regra do Carrossel (Capa + Último Slide):** No miolo do carrossel (slides 2 a N-1), o logo desaparece para manter linguagem editorial/revista. Só aparece na capa (discreto) e no último slide (assinatura + CTA).
3. **Tamanho e contraste:** Ocupa cerca de **8% a 12% da largura** do card, alinhado exatamente à margem do grid (ex.: `48px` ou `64px` das bordas).
   - Sobre fundo escuro ou foto com *scrim* escuro: usar **Logo Negativo / Monocromático Branco**.
   - Sobre fundo claro (`#FFFFFF` / `#F4F6F9`): usar **Logo Horizontal Claro** ou **Monograma**.
4. **Presença orgânica em cena:** Em fotos de campo, a marca também pode aparecer naturalmente no uniforme com EPI, adesivo do painel/QGBT ou placa técnica da obra.

---

## 2. Padrões de Assets Visuais Identificados

### A. Texturas e Fundos (Para evitar "chapado estéril")
- **Film Grain / Ruído Fino (MONO C1 / Silcar):** Overlay SVG sutil (`opacity: 0.03–0.05`) sobre fundos `#07132B`, `#0B0D12` e `#F4F6F9`.
- **Grid Técnico Milimetrado (Asaccov / Engenharia):** Malha quadriculada finíssima (`1px`, `rgba(255,255,255,0.04)` no escuro ou `rgba(11,31,68,0.04)` no claro), remetendo a prancha de projeto elétrico.
- **Scrim Direcional (Silcar / MONO C2):** Degradê linear suave na região onde a manchete pousa sobre fotografia, garantindo contraste AA/AAA sem precisar colocar caixa atrás do texto.

### B. Elementos Proprietários de Marca (Identidade sem Template Fixo)
- **Marcas de Registro (`+`):** Pequenas cruzes técnicas nos cantos internos do grid (`48px`–`64px`), como visto na MONO C1.
- **Arco de Energia CBE (Seamless):** Elemento vetorial derivado do arco vermelho (`#E00A17`) do logo da CBE, cortado na borda direita de um slide e continuado na mesma altura na borda esquerda do próximo.
- **Linha Técnica CBE:** Fio horizontal `1px` (`#0B1F44` ou `rgba(255,255,255,0.24)`) com filete `#E00A17` nos últimos 4% a 8% à direita (usado apenas na capa/encerramento).
- **Mira / Indicador Técnico (Silcar / WAGO):** Círculo fino ou linha guia em `#E00A17` apontando um detalhe real na foto (ex.: barramento, ponto de aquecimento, disjuntor).
- **Micro-metadados de Prancha:** Texto seco em `Space Grotesk` (`11px–12px`, tracking largo, sem caixa/pílula ao redor), ex.: `PROJETO E EXECUÇÃO | NBR 5410`.

### C. Presets de Tratamento Fotográfico
1. **Full-Bleed Dramático (Tucci / Silcar):** Contraste alto, sombras profundas e leve dessaturação para que o azul/vermelho CBE não brigue com cores aleatórias da foto.
2. **Documental P&B + Selective Color (MONO C4):** Foto da obra/painel em preto e branco de alto contraste com 1 elemento destacado em `#E00A17` (ou `#002870`).
3. **Close Técnico de Campo (WAGO):** Detalhe fechado em conexão elétrica, torque, QGBT organizado ou falha real de instalação.

---

## 3. Inventário: O que Já Temos vs. O que Precisamos

### Já temos na biblioteca (`cbe-marketing/assets/`)
- Logos em PNG: `cbe-logo-horizontal-claro.png`, `cbe-logo-horizontal-escuro.png`, `cbe-logo-monograma.png`.
- Fontes oficiais: `SpaceGrotesk-*.ttf` e `Inter_18pt-*.ttf`.
- Fotos iniciais de solar: `solar-01-arch.jpg` a `solar-05-roof.jpg` e `placas-cbe-real.png`.

### O que precisamos reunir e gerar para produzir em série
1. **Acervo Real de Campo (você separa):**
   - Fotos de quadros elétricos (QGBT, comandos) — prontos e em montagem.
   - Fotos de cabines de medição, subestações e grupos geradores (sem expor marca/fachada de clientes restritos).
   - Fotos de equipe com EPI completo em ação.
   - Fotos de "dor real" (fiação bagunçada, disjuntor queimado, aquecimento) para comparativos estilo WAGO.
2. **Kit de Assets em Código HTML/CSS/SVG (eu gero na biblioteca):**
   - Arquivo base reutilizável (`post-kit.css` / `assets.svg`) com: textura de grão, grid técnico milimetrado, marcas `+`, Arco CBE seamless, Linha Técnica CBE, mira vermelha e classes de *scrim* e P&B.
   - Versão monocromática branca limpa da assinatura CBE para aplicação sobre fotos escuras.
