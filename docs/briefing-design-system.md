# Briefing Oficial do Design System — Corrêa Barbosa Engenharia (CBE)

- **Projeto:** `NEW-CBE` (Design System + Novo Site Institucional)
- **Marca:** Corrêa Barbosa Engenharia (CBE) — *Soluções em Sistemas de Energia*
- **Stack Definida:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Glisse (Liquid Glass) + Sonner + Lucide React
- **Tema:** Light Mode principal (`#FFFFFF` / `#F4F6F9`) com seções Dark nativas (`#07132B` / `#0B1F44`) e camadas flutuantes em Liquid Glass (`glisse`)
- **Diretriz de Craft:** Arquitetura de tokens em 3 camadas (`Primitive -> Semantic -> Component`), grid estrito de `4px`, raios concêntricos, materiais translúcidos (`glisse`) e microinterações segundo a filosofia de Design Engineering de Emil Kowalski.

---

## A. Identidade Visual

### 1. Ativos de Marca Oficiais (`public/assets/logos/`)
- `cbe-logo-horizontal-claro.png`: Uso padrão sobre fundos claros (`#FFFFFF`, `#F4F6F9`).
- `cbe-logo-horizontal-escuro.png`: Uso negativo sobre fundos escuros (`#07132B`, `#0B1F44`) e fotografias.
- `cbe-logo-monograma.png`: Uso compacto para selos, cabeçalhos reduzidos e favicon.

### 2. Paleta de Cores (Regra 80 / 15 / 5)
- **80% Neutros:**
  - `--surface-canvas`: `#FFFFFF`
  - `--surface-subtle`: `#F4F6F9`
  - `--surface-dark`: `#07132B`
  - `--border-hairline`: `#DCE2EC`
  - `--text-primary`: `#111827`
  - `--text-secondary`: `#4B5563`
  - `--text-on-dark`: `#F8FAFC`
- **15% Azul CBE:**
  - `--color-primary`: `#002870` (Azul CBE principal e CTA primário)
  - `--color-primary-hover`: `#003888`
  - `--color-secondary`: `#0B1F44` (Navy técnico para títulos, cabeçalhos e blocos institucionais)
- **5% Acento Único:**
  - `--color-accent`: `#E00A17` (Vermelho CBE para Linha Técnica, indicadores ativos e alertas críticos)

### 3. Tipografia
- **Display e Títulos:** `Space Grotesk` (`500`, `600`, `700`), `text-wrap: balance`, tracking `-0.02em` a `-0.03em`.
- **Interface, Corpo e Tabelas:** `Inter` (`400`, `500`, `600`).
- **Dados Técnicos:** `font-variant-numeric: tabular-nums` obrigatório em métricas (`kWp`, normas `NBR`, datas e tabelas).

### 4. Geometria e Grid Estrito de 4px
- Escala de espaçamento: `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px`.
- Raios permitidos: `4px` (`sm`), `8px` (`md`), `12px` (`lg`), `16px` (`xl`).
- Fórmula de raios concêntricos: `Raio Interno = Raio Externo - Padding`.
- Assinatura gráfica: **Linha Técnica CBE** (`1px` ou `2px` em `#0B1F44` com filete `#E00A17` nos últimos 4% a 8% à direita).

### 5. Motion e Microinterações (Emil Kowalski)
- Curvas customizadas:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Durações UI `< 300ms` (`150ms–250ms`), saídas 20% mais curtas que entradas, modals/drawers até `400ms`.
- Botões com feedback tátil `:active { transform: scale(0.97); }`.
- Entradas nunca a partir de `scale(0)` — usar `scale(0.95)` + `opacity: 0`.
- Hover isolado em `@media (hover: hover) and (pointer: fine)` e suporte a `@media (prefers-reduced-motion: reduce)`.
- Zero emojis e zero badges decorativos de enchimento.

---

## B. Contexto Técnico
- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Sonner.
- **Fonte da Verdade de Tokens:** `src/styles/design-tokens.json` e `src/styles/tokens.css`.

---

## C. Escopo de Componentes Prioritários
1. **Ações:** `Button` (`primary`, `secondary`, `outline`, `ghost`, `destructive`; tamanhos `sm`, `md`, `lg`; estados `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`), `Link`.
2. **Formulários:** `Input`, `Textarea`, `Select`, `Checkbox`, `FormField` (com estados `default`, `focus`, `error`, `disabled`).
3. **Superfícies e Dados:** `Card` (com suporte a raios concêntricos), `StatCard` (KPI com `tabular-nums`), `Table` técnica, `Accordion`, `TechnicalDivider` (Linha Técnica CBE).
4. **Navegação e Filtros:** `Tabs` (com indicador deslizante em `transform` / `clip-path`), `FilterBar`, `Navbar`.
5. **Feedback e Overlay:** `Modal / Dialog` (entrada `scale(0.95)` + `opacity`), `Popover` (`transform-origin` no gatilho), `Tooltip` (sem delay em hovers subsequentes), `Badge` (apenas semântico/status), `Toast` (Sonner), `Skeleton`.
