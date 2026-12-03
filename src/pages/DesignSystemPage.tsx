import * as React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Grid2x2,
  Info,
  Layers,
  Menu as MenuIcon,
  Palette,
  SlidersHorizontal,
  Sparkles,
  SquareStack,
  Zap,
} from 'lucide-react'
import {
  Button as GlisseButton,
  Glass,
  Menu as GlisseMenu,
  SegmentedControl,
  TabBar,
} from 'glisse'
import { toast } from 'sonner'
import {
  Accordion,
  Badge,
  Button,
  Card,
  CardConcentricFrame,
  FormField,
  Input,
  Modal,
  Select,
  StatCard,
  Tabs,
  TechnicalDivider,
  Textarea,
} from '../components/ui'

interface ColorTokenItem {
  name: string
  token: string
  hex: string
  ratio: '80% Neutros' | '15% Azul CBE' | '5% Acento'
  usage: string
  darkText?: boolean
}

const COLOR_TOKENS: ColorTokenItem[] = [
  {
    name: 'Surface Canvas',
    token: '--surface-canvas',
    hex: '#FFFFFF',
    ratio: '80% Neutros',
    usage: 'Fundo principal de páginas e documentos',
    darkText: true,
  },
  {
    name: 'Surface Subtle',
    token: '--surface-subtle',
    hex: '#F4F6F9',
    ratio: '80% Neutros',
    usage: 'Zebra de tabelas, cards de apoio e inputs desabilitados',
    darkText: true,
  },
  {
    name: 'Border Hairline',
    token: '--border-hairline',
    hex: '#DCE2EC',
    ratio: '80% Neutros',
    usage: 'Divisórias sutis de 1px e contornos de campos',
    darkText: true,
  },
  {
    name: 'Text Primary',
    token: '--text-primary',
    hex: '#111827',
    ratio: '80% Neutros',
    usage: 'Leitura principal e rótulos de formulário',
  },
  {
    name: 'Surface Dark',
    token: '--surface-dark',
    hex: '#07132B',
    ratio: '80% Neutros',
    usage: 'Seções dark nativas, capas técnicas e footer',
  },
  {
    name: 'CBE Navy 900',
    token: '--color-secondary',
    hex: '#0B1F44',
    ratio: '15% Azul CBE',
    usage: 'Títulos fortes, cabeçalhos de tabela e Linha Técnica',
  },
  {
    name: 'CBE Blue 700',
    token: '--color-primary',
    hex: '#002870',
    ratio: '15% Azul CBE',
    usage: 'Azul oficial do logo, CTA primário e foco',
  },
  {
    name: 'CBE Blue 600',
    token: '--color-primary-hover',
    hex: '#003888',
    ratio: '15% Azul CBE',
    usage: 'Estado hover de ações primárias',
  },
  {
    name: 'CBE Red 600',
    token: '--color-accent',
    hex: '#E00A17',
    ratio: '5% Acento',
    usage: 'Filete da Linha Técnica, marcador crítico e foco de atenção',
  },
]

const SPACING_SCALE = [
  { token: '--space-1', px: 4 },
  { token: '--space-2', px: 8 },
  { token: '--space-3', px: 12 },
  { token: '--space-4', px: 16 },
  { token: '--space-5', px: 20 },
  { token: '--space-6', px: 24 },
  { token: '--space-8', px: 32 },
  { token: '--space-10', px: 40 },
  { token: '--space-12', px: 48 },
  { token: '--space-16', px: 64 },
  { token: '--space-20', px: 80 },
  { token: '--space-24', px: 96 },
]

const SAMPLE_CASES = [
  {
    id: '01',
    local: 'Galpão Américo Multivisi',
    cidade: 'Uberlândia/MG',
    segmento: 'Comercial',
    potencia: '65,52 kWp',
    status: 'Operando',
  },
  {
    id: '02',
    local: 'Bairro Tubalina',
    cidade: 'Uberlândia/MG',
    segmento: 'Comercial',
    potencia: '46,20 kWp',
    status: 'Operando',
  },
  {
    id: '03',
    local: 'Condomínio Vertical',
    cidade: 'Uberlândia/MG',
    segmento: 'Residencial',
    potencia: '40,92 kWp',
    status: 'Operando',
  },
  {
    id: '04',
    local: 'Metalúrgica',
    cidade: 'Uberlândia/MG',
    segmento: 'Comercial',
    potencia: '31,20 kWp',
    status: 'Operando',
  },
  {
    id: '05',
    local: 'Condomínio Cyrela',
    cidade: 'Uberlândia/MG',
    segmento: 'Residencial',
    potencia: '19,80 kWp',
    status: 'Operando',
  },
  {
    id: '06',
    local: 'Clínica Médica',
    cidade: 'Prata/MG',
    segmento: 'Comercial',
    potencia: '17,16 kWp',
    status: 'Operando',
  },
]

const SERVICE_PILLARS = [
  {
    id: 'projetos',
    title: '01. Projetos e Laudos',
    subtitle: 'Subestações, SPDA, PIE, RTI, NBR 5410, NBR 5419 e NR-10',
    content:
      'Elaboração de projetos elétricos industriais, prediais e de cabines de medição, além de laudos técnicos de baixa e alta tensão, estudos de seletividade e auditorias normativas.',
  },
  {
    id: 'consultorias',
    title: '02. Consultorias e Comissionamento',
    subtitle: 'Gerenciamento energético, qualidade de energia e ensaios em campo',
    content:
      'Diagnóstico energético, estudo de opção tarifária, correção de fator de potência e comissionamento completo para assegurar a performance e a continuidade das instalações.',
  },
  {
    id: 'instalacoes',
    title: '03. Instalações Elétricas',
    subtitle: 'QGBT, subestações, SPDA, bancos de capacitores e grupos geradores',
    content:
      'Execução com mão de obra própria e especializada em montagem de quadros elétricos, infraestruturas industriais, cabines de medição e manutenção de geradores.',
  },
  {
    id: 'automacao',
    title: '04. Automação Industrial e Predial',
    subtitle: 'Painéis de comando, telemetria e controle de processos',
    content:
      'Automação de processos industriais, projetos especiais para máquinas, medição remota de energia e lógicas de comando integradas.',
  },
]

export default function App() {
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null)
  const [activeNav, setActiveNav] = React.useState('marca')
  const [segmentTab, setSegmentTab] = React.useState('todos')
  const [glassVariantDemo, setGlassVariantDemo] = React.useState<'regular' | 'clear'>('regular')
  const [modalOpen, setModalOpen] = React.useState(false)
  const [popoverOpen, setPopoverOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [formState, setFormState] = React.useState({
    nome: '',
    empresa: '',
    servico: 'projetos',
    mensagem: '',
  })
  const [formError, setFormError] = React.useState<string | null>(null)

  const filteredCases = React.useMemo(() => {
    if (segmentTab === 'todos') return SAMPLE_CASES
    return SAMPLE_CASES.filter((item) => item.segmento.toLowerCase() === segmentTab)
  }, [segmentTab])

  function handleNavigateSection(sectionId: string) {
    setActiveNav(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleCopyToken(hex: string, token: string) {
    navigator.clipboard?.writeText(hex)
    setCopiedHex(hex)
    toast.success(`Token copiado: ${token} (${hex})`)
    window.setTimeout(() => setCopiedHex(null), 1600)
  }

  function handleDemoSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!formState.nome.trim()) {
      setFormError('Informe o nome completo do responsável técnico ou solicitante.')
      return
    }
    setFormError(null)
    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      toast.success('Solicitação registrada no fluxo de demonstração da CBE.')
      setFormState({ nome: '', empresa: '', servico: 'projetos', mensagem: '' })
    }, 800)
  }

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] pb-24">
      {/* Floating Liquid Glass Navbar (Glisse) */}
      <header className="sticky top-4 z-40 mx-auto max-w-[1200px] px-6">
        <Glass
          variant="regular"
          style={{ borderRadius: 16 }}
          className="px-5 h-16 flex items-center justify-between gap-6"
        >
          <a href="#topo" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/logos/cbe-logo-horizontal-claro.png"
              alt="CBE | Corrêa Barbosa Engenharia"
              className="h-8 w-auto object-contain"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-[14px] font-medium text-[var(--color-secondary)]">
            {[
              { id: 'marca', label: 'Marca' },
              { id: 'cores', label: 'Cores' },
              { id: 'tipografia', label: 'Tipografia' },
              { id: 'grid', label: 'Grid 4px' },
              { id: 'glass', label: 'Liquid Glass' },
              { id: 'componentes', label: 'Componentes' },
              { id: 'dark-section', label: 'Seção Dark' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateSection(item.id)}
                className="cursor-pointer hover:text-[var(--color-primary)] transition-colors duration-[160ms]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/"
              className="pressable inline-flex items-center gap-1.5 h-8 px-3 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)]/80 text-[13px] font-medium text-[var(--color-secondary)] hover:border-[var(--border-strong)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site CBE</span>
            </Link>
            <GlisseMenu
              aria-label="Ações rápidas do Design System"
              icon={<MenuIcon className="h-4 w-4" />}
              align="end"
              items={[
                {
                  label: 'Abrir demonstração de Modal',
                  onSelect: () => setModalOpen(true),
                },
                {
                  label: 'Copiar Azul CBE (#002870)',
                  onSelect: () => handleCopyToken('#002870', '--color-primary'),
                },
                {
                  label: 'Copiar Vermelho CBE (#E00A17)',
                  onSelect: () => handleCopyToken('#E00A17', '--color-accent'),
                },
                'separator',
                {
                  label: 'Ir para Seção Dark',
                  onSelect: () => handleNavigateSection('dark-section'),
                },
              ]}
            />
            <Button size="sm" onClick={() => setModalOpen(true)}>
              Testar Modal
            </Button>
          </div>
        </Glass>
      </header>

      <main id="topo">
        {/* Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-12">
          <div className="max-w-[780px] flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="primary">Design System v1.1</Badge>
              <Badge tone="neutral">Grid 4px</Badge>
              <Badge tone="neutral">Glisse Liquid Glass</Badge>
              <Badge tone="neutral">Tokens em 3 Camadas</Badge>
            </div>

            <h1 className="font-heading text-[40px] sm:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--color-secondary)]">
              Fundação visual e de engenharia de interface para a Corrêa Barbosa Engenharia
            </h1>

            <p className="text-[17px] leading-7 text-[var(--text-secondary)] max-w-[660px]">
              Sistema de design construído sobre a proporção cromática 80/15/5, tipografia Space
              Grotesk e Inter, múltiplos estritos de 4px, raios concêntricos, camadas flutuantes em
              Liquid Glass (Glisse) e microinterações calibradas para resposta tátil imediata.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" onClick={() => handleNavigateSection('glass')}>
                Explorar Liquid Glass
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => handleNavigateSection('componentes')}
              >
                Ver Componentes Base
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Potência Fotovoltaica Documentada"
              value="326,15"
              unit="kWp"
              detail="18 projetos entre Uberlândia e Prata/MG"
            />
            <StatCard
              label="Atuação em Engenharia Elétrica"
              value="2014"
              detail="Equipe própria para projetos e execução"
            />
            <StatCard
              label="Clientes e Parceiros"
              value="25+"
              detail="BRF, Syngenta, Petrobras, Hospital Madrecor"
            />
            <StatCard
              label="Unidade Base do Grid"
              value="4"
              unit="px"
              detail="Espaçamento, altura e raios concêntricos"
              accent
            />
          </div>

          <div className="mt-12">
            <TechnicalDivider />
          </div>
        </section>

        {/* Seção 1: Ativos de Marca */}
        <section id="marca" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
              Ativos Oficiais da Marca
            </h2>
            <p className="text-[15px] text-[var(--text-secondary)]">
              Aplicação controlada dos três PNGs aprovados sobre suas respectivas superfícies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="flex flex-col justify-between gap-6">
              <div className="flex h-32 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6">
                <img
                  src="/assets/logos/cbe-logo-horizontal-claro.png"
                  alt="Logo horizontal claro CBE"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                  Horizontal Principal (Light)
                </span>
                <span className="text-[13px] text-[var(--text-secondary)]">
                  Navbar flutuante, propostas, laudos e fundos #FFFFFF ou #F4F6F9.
                </span>
              </div>
            </Card>

            <Card className="flex flex-col justify-between gap-6">
              <div className="flex h-32 items-center justify-center rounded-[var(--radius-md)] bg-[var(--surface-dark)] p-6">
                <img
                  src="/assets/logos/cbe-logo-horizontal-escuro.png"
                  alt="Logo horizontal negativo CBE"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                  Horizontal Negativo (Dark)
                </span>
                <span className="text-[13px] text-[var(--text-secondary)]">
                  Seções dark #07132B, capas institucionais, footer e fotos.
                </span>
              </div>
            </Card>

            <Card className="flex flex-col justify-between gap-6">
              <div className="flex h-32 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6">
                <img
                  src="/assets/logos/cbe-logo-monograma.png"
                  alt="Monograma CBE"
                  className="max-h-20 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                  Monograma Compacto
                </span>
                <span className="text-[13px] text-[var(--text-secondary)]">
                  Favicon, cabeçalhos reduzidos, avatares e selos técnicos.
                </span>
              </div>
            </Card>
          </div>
        </section>

        {/* Seção 2: Paleta de Cores */}
        <section id="cores" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
                Paleta Cromática (Regra 80 / 15 / 5)
              </h2>
              <p className="text-[15px] text-[var(--text-secondary)]">
                Clique em qualquer amostra para copiar o código hexadecimal.
              </p>
            </div>
            <span className="text-[13px] text-[var(--text-muted)] tabular-nums">
              9 tokens centrais + 3 estados semânticos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COLOR_TOKENS.map((item) => (
              <button
                key={item.token}
                type="button"
                onClick={() => handleCopyToken(item.hex, item.token)}
                className="pressable hover-card group text-left rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-2 cursor-pointer"
              >
                <div
                  className="h-24 w-full rounded-[var(--radius-md)] border border-black/5 p-3 flex items-start justify-between"
                  style={{ backgroundColor: item.hex }}
                >
                  <span
                    className={`text-[11px] font-medium px-2 py-1 rounded-[var(--radius-sm)] ${
                      item.darkText
                        ? 'bg-black/5 text-[var(--text-primary)]'
                        : 'bg-white/15 text-white'
                    }`}
                  >
                    {item.ratio}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] ${
                      item.darkText
                        ? 'bg-black/5 text-[var(--text-primary)]'
                        : 'bg-white/15 text-white'
                    }`}
                  >
                    {copiedHex === item.hex ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[15px] font-semibold text-[var(--color-secondary)]">
                      {item.name}
                    </span>
                    <span className="text-[12px] font-medium text-[var(--text-secondary)] tabular-nums">
                      {item.hex}
                    </span>
                  </div>
                  <code className="text-[12px] text-[var(--color-primary)]">{item.token}</code>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-4 pt-1">
                    {item.usage}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Seção 3: Tipografia */}
        <section id="tipografia" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
              Tipografia (Space Grotesk + Inter)
            </h2>
            <p className="text-[15px] text-[var(--text-secondary)]">
              Títulos balanceados em Space Grotesk, leitura de interface em Inter e números
              tabulares obrigatórios em métricas técnicas.
            </p>
          </div>

          <Card className="divide-y divide-[var(--border-hairline)] p-0 overflow-hidden">
            <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <span className="text-[12px] font-medium text-[var(--text-muted)] w-44 shrink-0 tabular-nums">
                Display · 48px / 700
              </span>
              <p className="font-heading text-[36px] sm:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--color-secondary)] flex-1">
                Soluções em Sistemas de Energia
              </p>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <span className="text-[12px] font-medium text-[var(--text-muted)] w-44 shrink-0 tabular-nums">
                H2 Seção · 28px / 700
              </span>
              <p className="font-heading text-[28px] font-bold leading-9 tracking-[-0.02em] text-[var(--color-secondary)] flex-1">
                Engenharia elétrica industrial, predial e fotovoltaica
              </p>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <span className="text-[12px] font-medium text-[var(--text-muted)] w-44 shrink-0 tabular-nums">
                H3 Card · 20px / 600
              </span>
              <p className="font-heading text-[20px] font-semibold leading-7 text-[var(--color-secondary)] flex-1">
                Laudo Técnico das Instalações Elétricas (BT e AT)
              </p>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <span className="text-[12px] font-medium text-[var(--text-muted)] w-44 shrink-0 tabular-nums">
                Body · 15px / 400
              </span>
              <p className="text-[15px] leading-6 text-[var(--text-secondary)] flex-1">
                Da concepção do projeto executivo ao comissionamento em campo, a Corrêa Barbosa
                Engenharia entrega documentação conforme NBR 5410, NBR 5419 e NR-10 com equipe
                técnica própria.
              </p>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4 bg-[var(--surface-subtle)]">
              <span className="text-[12px] font-medium text-[var(--text-muted)] w-44 shrink-0 tabular-nums">
                Tabular Nums · Inter
              </span>
              <div className="flex flex-wrap gap-6 text-[16px] font-semibold text-[var(--color-secondary)] tabular-nums flex-1">
                <span>65,52 kWp</span>
                <span>326,15 kWp</span>
                <span>NBR 5410 / 5419</span>
                <span>(34) 3225-7667</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Seção 4: Grid 4px e Raios Concêntricos */}
        <section id="grid" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
              Grid Estrito de 4px e Raios Concêntricos
            </h2>
            <p className="text-[15px] text-[var(--text-secondary)]">
              Todos os espaçamentos e arredondamentos são múltiplos exatos de 4px. Elementos
              aninhados obedecem à fórmula Raio Interno = Raio Externo - Padding.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--color-secondary)] pb-2 border-b border-[var(--border-hairline)]">
                <SlidersHorizontal className="h-4 w-4 text-[var(--color-primary)]" />
                <span>Escala de Espaçamento (4px a 96px)</span>
              </div>
              <div className="flex flex-col gap-2.5 pt-1">
                {SPACING_SCALE.map((step) => (
                  <div key={step.token} className="flex items-center gap-4">
                    <code className="w-24 text-[12px] text-[var(--text-secondary)] shrink-0">
                      {step.token}
                    </code>
                    <span className="w-12 text-[12px] font-medium text-[var(--color-secondary)] tabular-nums shrink-0">
                      {step.px}px
                    </span>
                    <div
                      className="h-3 rounded-[var(--radius-sm)] bg-[var(--color-primary)]"
                      style={{ width: `${Math.min(step.px * 2.5, 240)}px` }}
                    />
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex flex-col gap-6">
              <CardConcentricFrame>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                      Demonstração de Raio Concêntrico
                    </span>
                    <Badge tone="primary">16px - 8px = 8px</Badge>
                  </div>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-6">
                    A moldura externa possui{' '}
                    <code className="text-[var(--color-primary)]">border-radius: 16px</code> e{' '}
                    <code className="text-[var(--color-primary)]">padding: 8px</code>. O bloco
                    interno recebe exatamente{' '}
                    <code className="text-[var(--color-primary)]">border-radius: 8px</code> para
                    manter a curvatura visualmente paralela nos quatro cantos.
                  </p>
                </div>
              </CardConcentricFrame>

              <Card className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--color-secondary)]">
                  <Layers className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>Escala de Raios Permitidos</span>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: 'sm', val: '4px', cls: 'rounded-[4px]' },
                    { name: 'md', val: '8px', cls: 'rounded-[8px]' },
                    { name: 'lg', val: '12px', cls: 'rounded-[12px]' },
                    { name: 'xl', val: '16px', cls: 'rounded-[16px]' },
                  ].map((r) => (
                    <div key={r.name} className="flex flex-col items-center gap-2">
                      <div
                        className={`h-14 w-full border-2 border-[var(--color-primary)] bg-[var(--color-primary-subtle)] ${r.cls}`}
                      />
                      <span className="text-[12px] font-medium text-[var(--text-secondary)] tabular-nums">
                        {r.name} ({r.val})
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Seção 5: Camadas Flutuantes & Liquid Glass (Glisse) */}
        <section id="glass" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
                Camadas Flutuantes e Liquid Glass (Glisse)
              </h2>
              <p className="text-[15px] text-[var(--text-secondary)] max-w-[680px]">
                Material translúcido reservado exclusivamente para camadas flutuantes — navbar,
                abas de navegação (TabBar), controles segmentados, menus e overlays — preservando
                leitura cristalina sobre fundos claros ou escuros.
              </p>
            </div>

            <SegmentedControl
              size="lg"
              value={glassVariantDemo}
              onValueChange={(val) => setGlassVariantDemo(val as 'regular' | 'clear')}
              items={[
                { value: 'regular', label: 'Regular (Frost)' },
                { value: 'clear', label: 'Clear (Óptico)' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Palco Claro com grade arquitetônica de fundo */}
            <div
              className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-hairline)] p-6 min-h-[300px] flex flex-col justify-between gap-6"
              style={{
                backgroundColor: '#EEF3FB',
                backgroundImage:
                  'linear-gradient(to right, rgba(0, 40, 112, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 40, 112, 0.08) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-[var(--color-secondary)] uppercase tracking-wider">
                  Superfície Clara · Malha 24px
                </span>
                <Badge tone="primary">variant=&quot;{glassVariantDemo}&quot;</Badge>
              </div>

              <Glass
                variant={glassVariantDemo}
                interactive
                style={{ borderRadius: 16, padding: 20 }}
                className="flex flex-col gap-3"
              >
                <span className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                  Painel Flutuante Interativo
                </span>
                <p className="text-[14px] text-[var(--text-secondary)] leading-6">
                  Clique e pressione este bloco para testar a resposta luminosa e a refração nas
                  bordas do Glisse com raio estrito de 16px.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <GlisseButton
                    variant="filled"
                    tint="#002870"
                    size="lg"
                    onClick={() => toast.success('Ação primária Glisse (Azul CBE #002870).')}
                  >
                    Ação Primária
                  </GlisseButton>
                  <GlisseButton
                    variant="glass"
                    size="lg"
                    onClick={() => toast.info('Botão Glass secundário acionado.')}
                  >
                    Ação Glass
                  </GlisseButton>
                </div>
              </Glass>
            </div>

            {/* Palco Escuro (#07132B) com data-theme="dark" */}
            <div
              data-theme="dark"
              className="section-dark relative overflow-hidden rounded-[var(--radius-xl)] border border-white/15 p-6 min-h-[300px] flex flex-col justify-between gap-6"
              style={{
                backgroundColor: '#07132B',
                backgroundImage:
                  'linear-gradient(to right, rgba(248, 250, 252, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(248, 250, 252, 0.07) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-white/80 uppercase tracking-wider">
                  Superfície Dark #07132B · Malha 24px
                </span>
                <span className="inline-flex items-center h-6 px-2 rounded-[4px] border border-white/20 bg-white/10 text-[12px] font-medium text-white">
                  data-theme=&quot;dark&quot;
                </span>
              </div>

              <Glass
                variant={glassVariantDemo}
                interactive
                style={{ borderRadius: 16, padding: 20 }}
                className="flex flex-col gap-3"
              >
                <span className="font-heading text-[18px] font-semibold text-white">
                  Overlay Técnico sobre Fotografia ou Dark
                </span>
                <p className="text-[14px] text-white/75 leading-6">
                  Ideal para legendas técnicas sobre fotos de obras, controles de galeria de cases
                  e menus flutuantes sobre o Hero escuro da CBE.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <GlisseButton
                    variant="filled"
                    tint="#003888"
                    size="lg"
                    onClick={() => toast.success('CTA sobre fundo escuro acionado.')}
                  >
                    Ver Obra Completa
                  </GlisseButton>
                  <GlisseButton
                    variant="glass"
                    size="lg"
                    onClick={() => toast.info('Controle translúcido em modo dark.')}
                  >
                    Detalhes Técnicos
                  </GlisseButton>
                </div>
              </Glass>
            </div>
          </div>
        </section>

        {/* Seção 6: Componentes Interativos */}
        <section id="componentes" className="mx-auto max-w-[1200px] px-6 py-12 scroll-mt-24">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[var(--color-secondary)]">
              Componentes Base e Microinterações
            </h2>
            <p className="text-[15px] text-[var(--text-secondary)]">
              Experimente cliques, filtros com lente de vidro, validação de formulário, popover em
              Glass e modal.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {/* Botões e Popover em Glass */}
            <Card className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <h3 className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                    Botões e Resposta Tátil
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Clique e segure para sentir o scale(0.97) em 150ms com curva ease-out customizada.
                  </p>
                </div>

                {/* Origin-aware Glass Popover demo */}
                <div className="relative">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPopoverOpen((prev) => !prev)}
                  >
                    <Info className="h-4 w-4" />
                    Popover Glass Origin-Aware
                  </Button>
                  {popoverOpen && (
                    <div
                      className="popover-surface absolute right-0 top-10 z-20 w-72"
                      style={{ ['--transform-origin' as string]: 'top right' }}
                    >
                      <Glass variant="regular" style={{ borderRadius: 12, padding: 16 }}>
                        <p className="font-heading text-[14px] font-semibold text-[var(--color-secondary)]">
                          Vidro ancorado no gatilho
                        </p>
                        <p className="mt-1 text-[13px] text-[var(--text-secondary)] leading-5">
                          Combina a refração do Glisse com a disciplina do Emil Kowalski: entra de
                          scale(0.95) a partir do botão de origem.
                        </p>
                      </Glass>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary CTA</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="primary" loading>
                  Enviando
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
                <Button size="sm">Small (32px)</Button>
                <Button size="md">Medium (40px)</Button>
                <Button size="lg">Large (48px)</Button>
              </div>
            </Card>

            {/* SegmentedControl Glass + Tabs + Tabela Técnica de Cases */}
            <Card className="flex flex-col gap-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                    Filtro Liquid Glass e Tabela Técnica (Cases CBE)
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Segure e arraste a lente no controle Glisse ou clique nas tabs sincronizadas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <SegmentedControl
                    size="lg"
                    value={segmentTab}
                    onValueChange={setSegmentTab}
                    items={[
                      { value: 'todos', label: 'Todos (6)' },
                      { value: 'comercial', label: 'Comercial (4)' },
                      { value: 'residencial', label: 'Residencial (2)' },
                    ]}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-[12px] text-[var(--text-muted)]">
                  Versão alternativa de Tabs planas (também sincronizada):
                </span>
                <Tabs
                  value={segmentTab}
                  onChange={setSegmentTab}
                  items={[
                    { id: 'todos', label: 'Todos', count: SAMPLE_CASES.length },
                    { id: 'comercial', label: 'Comercial', count: 4 },
                    { id: 'residencial', label: 'Residencial', count: 2 },
                  ]}
                />
              </div>

              <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border-hairline)]">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-[var(--color-secondary)] text-white text-[12px] font-medium">
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Local / Empreendimento</th>
                      <th className="py-3 px-4">Cidade</th>
                      <th className="py-3 px-4">Segmento</th>
                      <th className="py-3 px-4 text-right">Potência</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {filteredCases.map((row, idx) => (
                      <tr
                        key={row.id}
                        className={
                          idx % 2 === 1
                            ? 'bg-[var(--surface-subtle)]'
                            : 'bg-[var(--surface-canvas)]'
                        }
                      >
                        <td className="py-3 px-4 font-medium text-[var(--text-muted)] tabular-nums">
                          {row.id}
                        </td>
                        <td className="py-3 px-4 font-medium text-[var(--color-secondary)]">
                          {row.local}
                        </td>
                        <td className="py-3 px-4 text-[var(--text-secondary)]">{row.cidade}</td>
                        <td className="py-3 px-4">
                          <Badge tone={row.segmento === 'Comercial' ? 'primary' : 'neutral'}>
                            {row.segmento}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-[var(--color-secondary)] tabular-nums">
                          {row.potencia}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Badge tone="success">{row.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Formulário + Accordion */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <form onSubmit={handleDemoSubmit} className="flex flex-col gap-4" noValidate>
                  <div className="flex flex-col gap-1 pb-2">
                    <h3 className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                      Formulário de Solicitação Técnica
                    </h3>
                    <p className="text-[13px] text-[var(--text-secondary)]">
                      Padrão para /contato, /parceiros e /trabalhe-conosco (altura 40px, raio 8px).
                    </p>
                  </div>

                  <FormField
                    label="Nome completo"
                    htmlFor="nome"
                    required
                    error={formError ?? undefined}
                  >
                    <Input
                      id="nome"
                      placeholder="Ex.: Eng. Ricardo Corrêa"
                      value={formState.nome}
                      hasError={Boolean(formError)}
                      onChange={(e) => {
                        setFormState((s) => ({ ...s, nome: e.target.value }))
                        if (formError) setFormError(null)
                      }}
                    />
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Empresa / Condomínio" htmlFor="empresa">
                      <Input
                        id="empresa"
                        placeholder="Razão social"
                        value={formState.empresa}
                        onChange={(e) => setFormState((s) => ({ ...s, empresa: e.target.value }))}
                      />
                    </FormField>

                    <FormField label="Frente de Serviço" htmlFor="servico">
                      <Select
                        id="servico"
                        value={formState.servico}
                        onChange={(e) => setFormState((s) => ({ ...s, servico: e.target.value }))}
                      >
                        <option value="projetos">Projetos e Laudos</option>
                        <option value="consultoria">Consultorias e Comissionamento</option>
                        <option value="instalacoes">Instalações Elétricas</option>
                        <option value="automacao">Automação</option>
                        <option value="fotovoltaico">Energia Fotovoltaica</option>
                      </Select>
                    </FormField>
                  </div>

                  <FormField
                    label="Escopo resumido"
                    htmlFor="mensagem"
                    hint="Informe tensão, demanda ou cidade da obra."
                  >
                    <Textarea
                      id="mensagem"
                      placeholder="Descreva brevemente a necessidade técnica..."
                      value={formState.mensagem}
                      onChange={(e) => setFormState((s) => ({ ...s, mensagem: e.target.value }))}
                    />
                  </FormField>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setFormError('Exemplo de estado de erro validado no campo obrigatório.')
                      }}
                    >
                      Simular Erro
                    </Button>
                    <Button type="submit" loading={isSubmitting}>
                      Enviar Solicitação
                    </Button>
                  </div>
                </form>
              </Card>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                    Accordion Técnico (4 Pilares CBE)
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Estrutura limpa para detalhar escopo de serviços sem poluição visual.
                  </p>
                </div>
                <Accordion items={SERVICE_PILLARS} defaultOpenId="projetos" />
              </div>
            </div>
          </div>
        </section>

        {/* Seção 7: Demonstração de Seção Dark Nativa */}
        <section
          id="dark-section"
          data-theme="dark"
          className="section-dark mt-12 bg-[var(--surface-canvas)] text-[var(--text-primary)] scroll-mt-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F8FAFC]/80">
                  <Zap className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Seção Dark Nativa (.section-dark)</span>
                </div>
                <h2 className="font-heading text-[32px] sm:text-[40px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                  Alto contraste técnico para capas institucionais e rodapés
                </h2>
                <p className="text-[16px] leading-7 text-[var(--text-secondary)] max-w-[580px]">
                  A camada semântica reatribui automaticamente superfícies, bordas e o Liquid Glass
                  para o azul profundo #07132B sem duplicar componentes.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button size="lg" onClick={() => setModalOpen(true)}>
                    Solicitar Proposta Técnica
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <GlisseButton
                    variant="glass"
                    size="lg"
                    onClick={() =>
                      toast.success('Contato padrão: (34) 3225-7667 | contato@cbe.eng.br')
                    }
                  >
                    Canais Oficiais (Glass)
                  </GlisseButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Glass variant="regular" style={{ borderRadius: 16, padding: 24 }}>
                  <div className="flex flex-col gap-6">
                    <img
                      src="/assets/logos/cbe-logo-horizontal-escuro.png"
                      alt="CBE Negativo"
                      className="h-12 w-auto object-contain self-start"
                    />
                    <div className="grid grid-cols-2 gap-4 text-[13px] tabular-nums">
                      <div>
                        <span className="block text-white/55">Telefone Fixo</span>
                        <span className="font-medium text-white">(34) 3225-7667</span>
                      </div>
                      <div>
                        <span className="block text-white/55">E-mail</span>
                        <span className="font-medium text-white">contato@cbe.eng.br</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-white/55">Sede</span>
                        <span className="font-medium text-white">
                          Rua Carmo Gifoni, 951 — Uberlândia, MG
                        </span>
                      </div>
                    </div>
                  </div>
                </Glass>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-4">
              <TechnicalDivider dark />
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-white/60">
                <span>
                  CBE | Corrêa Barbosa Engenharia — Soluções em Sistemas de Energia desde 2014
                </span>
                <span className="tabular-nums">Design System v1.1 · Grid 4px · Glisse Glass</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom Liquid Glass TabBar (Glisse) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]">
        <TabBar
          value={activeNav}
          onValueChange={handleNavigateSection}
          items={[
            { value: 'marca', label: 'Marca', icon: <SquareStack className="h-4 w-4" /> },
            { value: 'cores', label: 'Cores', icon: <Palette className="h-4 w-4" /> },
            { value: 'grid', label: 'Grid 4px', icon: <Grid2x2 className="h-4 w-4" /> },
            { value: 'glass', label: 'Glass', icon: <Sparkles className="h-4 w-4" /> },
            { value: 'componentes', label: 'UI', icon: <Layers className="h-4 w-4" /> },
            { value: 'dark-section', label: 'Dark', icon: <Zap className="h-4 w-4" /> },
          ]}
        />
      </div>

      {/* Modal Demo */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Especificação de Entrada de Modal"
        description="Modals mantêm transform-origin central e entram com scale(0.95) para 1 em 220ms ease-out."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Fechar
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false)
                toast.success('Padrão de modal validado.')
              }}
            >
              Confirmar Padrão
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4 text-[14px] text-[var(--text-secondary)] leading-6">
          <p>
            Este componente respeita acessibilidade de teclado (tecla{' '}
            <code className="text-[var(--color-primary)]">Esc</code> fecha), bloqueio de scroll no
            fundo e transições GPU-only em{' '}
            <code className="text-[var(--color-primary)]">transform</code> e{' '}
            <code className="text-[var(--color-primary)]">opacity</code>.
          </p>
          <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-4 text-[13px] tabular-nums">
            Raio externo: 16px · Padding interno: 24px · Curva: cubic-bezier(0.23, 1, 0.32, 1)
          </div>
        </div>
      </Modal>
    </div>
  )
}
