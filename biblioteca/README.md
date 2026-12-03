# Biblioteca Local de Conteúdo e Assets | CBE

> Central oficial do projeto `NEW-CBE` para guardar todos os assets de marca, fontes, logos, acervo fotográfico, referências, templates e produções geradas.
> **Regra de ouro:** Tudo o que for criado ou aprovado nesta frente deve ser salvo aqui dentro.

---

## Estrutura de Pastas

```text
biblioteca/
├── README.md        # Este índice central
├── brand-kit/       # SVGs proprietários (Arco, Linha Técnica, Mira, Grid, Grain, Marcas +) e cbe-post-kit.css
├── logos/           # Logos oficiais CBE (claro, escuro e monograma)
├── fonts/           # Fontes oficiais locais (Space Grotesk + Inter)
├── acervo/          # Fotos reais organizadas (solar/ + referência ao ACERVO-CBE/)
├── referencias/     # Estudos consolidados (MONO, WAGO, Pinterest, Padrões de Assets, Roteiro e Fotografia)
├── templates/       # Modelos base reutilizáveis em HTML/CSS (carrossel, estático, capa Reels)
└── producoes/       # Todas as peças geradas organizadas por data/semana (ex: 2026-12-semana-01/)
```

---

## Como Usar na Produção Diária

1. **Antes de criar:** Consultar `../AGENT.md`, `../MEMORY.md` e `referencias/`.
2. **Para montar peças em HTML/CSS:** Importar `brand-kit/cbe-post-kit.css`, fontes de `fonts/`, logos de `logos/` e SVGs de `brand-kit/`.
3. **Para escolher fotos reais:** Usar o acervo industrial em `../ACERVO-CBE/` (45 fotos de quadros, automação e inversores) e `acervo/solar/`.
4. **Ao gerar novos posts ou assets:**
   - Peças finais (HTML, imagens renderizadas, roteiros e legendas) vão para `producoes/<ano-mes-semana>/`.
   - Novos componentes ou SVGs reutilizáveis vão para `brand-kit/` ou `templates/`.

---

## Produções Validadas (Referência Viva)

- **`producoes/2026-12-post-01-tarifa-hora-certa/`** — Primeiro carrossel oficial validado (6 slides: Capa Exclusiva *full-bleed* + Par Seamless `02–03` em Off-White + Moldura Periférica `4:5` + Inversor Lateral sem moldura + Fechamento Off-White). Use este projeto como modelo base para novas produções.
