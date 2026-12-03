import * as React from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { Button as GlisseButton, Glass, SegmentedControl } from 'glisse'
import { Button, Card, Modal, TechnicalDivider } from '../components/ui'
import { CaseImage } from '../components/CaseImage'
import type { SiteLayoutContext } from '../components/layout/SiteLayout'
import {
  CBE_INFO,
  PARTNER_BRANDS,
  PROCESS_STEPS,
  SERVICE_PILLARS,
  SOLAR_CASES,
  TOTAL_SOLAR_KWP,
  type SolarCase,
} from '../data/cbeData'

export function HomePage() {
  const { openQuote } = useOutletContext<SiteLayoutContext>()
  const [caseFilter, setCaseFilter] = React.useState<'destaques' | 'comercial' | 'residencial'>(
    'destaques'
  )
  const [selectedCase, setSelectedCase] = React.useState<SolarCase | null>(null)

  const featuredPartners = React.useMemo(
    () => PARTNER_BRANDS.filter((brand) => brand.featured),
    []
  )

  const visibleCases = React.useMemo(() => {
    if (caseFilter === 'destaques') {
      return SOLAR_CASES.filter((item) => item.featured).slice(0, 6)
    }
    return SOLAR_CASES.filter((item) => item.segment.toLowerCase() === caseFilter).slice(0, 6)
  }, [caseFilter])

  const heroCase = SOLAR_CASES[0]

  return (
    <div>
      {/* 1. HERO INSTITUCIONAL DARK (#07132B) */}
      <section
        data-theme="dark"
        className="section-dark relative overflow-hidden bg-[var(--surface-canvas)] text-[var(--text-primary)] pt-28 sm:pt-36 pb-16 sm:pb-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248, 250, 252, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(248, 250, 252, 0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-3 text-[13px] font-medium text-white/70 tabular-nums">
                <span className="h-[2px] w-6 bg-[var(--color-accent)]" aria-hidden="true" />
                <span>Uberlândia e Triângulo Mineiro · Desde {CBE_INFO.foundedYear}</span>
              </div>

              <h1 className="font-heading text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Engenharia elétrica industrial, predial e sistemas de energia com equipe própria
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-7 text-white/75 max-w-[600px]">
                Da elaboração de projetos executivos e laudos normativos à montagem de subestações,
                automação e geração fotovoltaica. Qualidade técnica, segurança e cumprimento rigoroso
                de prazos.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button size="lg" onClick={() => openQuote()}>
                  Solicitar Orçamento
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Link to="/produtos-e-servicos">
                  <GlisseButton variant="glass" size="lg">
                    Explorar Serviços
                  </GlisseButton>
                </Link>
              </div>
            </div>

            {/* Painel visual real de obra com moldura concêntrica (16px / 8px) + etiqueta Glass */}
            <div className="lg:col-span-5">
              <div className="rounded-[var(--radius-xl)] border border-white/15 bg-white/[0.04] p-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-[#0B1F44]">
                  <CaseImage src={heroCase.imageUrl} alt={heroCase.title} />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7, 19, 43, 0.82) 0%, rgba(7, 19, 43, 0.12) 55%, transparent 100%)',
                    }}
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <Glass variant="clear" style={{ borderRadius: 8, padding: '12px 16px' }}>
                      <div className="flex items-end justify-between gap-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                            Case em Operação · {heroCase.segment}
                          </span>
                          <span className="font-heading text-[16px] font-semibold text-white">
                            {heroCase.title}
                          </span>
                        </div>
                        <span className="font-heading text-[20px] font-bold text-white tabular-nums shrink-0">
                          {heroCase.powerLabel}
                        </span>
                      </div>
                    </Glass>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Faixa de Métricas Reais da CBE */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="flex flex-col gap-1">
              <span className="font-heading text-[32px] font-bold text-white leading-none tabular-nums">
                {CBE_INFO.foundedYear}
              </span>
              <span className="text-[13px] text-white/65 leading-5">
                Atuação contínua em sistemas de energia
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-[32px] font-bold text-white leading-none tabular-nums">
                {TOTAL_SOLAR_KWP} <span className="text-[16px] font-medium text-white/75">kWp</span>
              </span>
              <span className="text-[13px] text-white/65 leading-5">
                Potência fotovoltaica documentada em 18 obras
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-[32px] font-bold text-white leading-none tabular-nums">
                25+
              </span>
              <span className="text-[13px] text-white/65 leading-5">
                Indústrias, hospitais, construtoras e parceiros
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-[32px] font-bold text-white leading-none tabular-nums">
                100%
              </span>
              <span className="text-[13px] text-white/65 leading-5">
                Execução com engenharia e equipe própria
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAIXA DE CREDIBILIDADE — CLIENTES E PARCEIROS */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <p className="text-[13px] font-medium text-[var(--text-secondary)]">
              Padrão de entrega validado por indústrias, hospitais, construtoras e operações críticas
            </p>
            <Link
              to="/parceiros"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-primary)] hover:underline shrink-0"
            >
              <span>Ver todas as 25 marcas</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {featuredPartners.map((brand) => (
              <div
                key={brand.name}
                className="h-14 px-4 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] flex items-center justify-center text-center"
              >
                <span className="font-heading text-[14px] font-semibold text-[var(--color-secondary)] tracking-[-0.01em]">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OS 4 PILARES DE ENGENHARIA */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[640px] flex flex-col gap-3">
            <h2 className="font-heading text-[32px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--color-secondary)]">
              Quatro frentes integradas de engenharia elétrica e automação
            </h2>
            <p className="text-[16px] leading-7 text-[var(--text-secondary)]">
              Atuamos em todo o ciclo da instalação elétrica — do projeto normativo ao
              comissionamento final em campo.
            </p>
          </div>

          <Link
            to="/produtos-e-servicos"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--color-primary)] hover:underline shrink-0"
          >
            <span>Ver escopo completo de serviços</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_PILLARS.map((pillar) => (
            <Card
              key={pillar.id}
              interactive
              className="flex flex-col justify-between gap-6 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading text-[13px] font-bold text-[var(--color-accent)] tabular-nums tracking-wider">
                    {pillar.number}
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {pillar.standards.map((std) => (
                      <span
                        key={std}
                        className="h-6 px-2 rounded-[var(--radius-sm)] bg-[var(--surface-subtle)] border border-[var(--border-hairline)] inline-flex items-center text-[11px] font-medium text-[var(--text-secondary)] tabular-nums"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-heading text-[22px] font-bold text-[var(--color-secondary)] tracking-[-0.02em]">
                  {pillar.title}
                </h3>

                <p className="text-[14px] leading-6 text-[var(--text-secondary)]">
                  {pillar.summary}
                </p>

                <ul className="flex flex-col gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[var(--text-primary)] leading-5"
                    >
                      <Check
                        className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--border-hairline)]">
                <Link
                  to={`/produtos-e-servicos#${pillar.id}`}
                  className="text-[13px] font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors duration-[160ms]"
                >
                  Detalhes técnicos
                </Link>
                <button
                  type="button"
                  onClick={() => openQuote(pillar.id)}
                  className="pressable inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-primary)] cursor-pointer hover:underline"
                >
                  <span>Orçar esta frente</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. PORTFÓLIO FOTOVOLTAICO COM FILTRO LIQUID GLASS */}
      <section className="bg-[var(--surface-subtle)] border-y border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-[600px] flex flex-col gap-3">
              <h2 className="font-heading text-[32px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--color-secondary)]">
                Portfólio de geração fotovoltaica em operação
              </h2>
              <p className="text-[15px] leading-6 text-[var(--text-secondary)]">
                Mais de <strong className="text-[var(--color-secondary)] tabular-nums">{TOTAL_SOLAR_KWP} kWp</strong> instalados
                em unidades comerciais, industriais e residenciais de alto padrão em Uberlândia e região.
              </p>
            </div>

            <SegmentedControl
              size="lg"
              value={caseFilter}
              onValueChange={(value) =>
                setCaseFilter(value as 'destaques' | 'comercial' | 'residencial')
              }
              items={[
                { value: 'destaques', label: 'Destaques' },
                { value: 'comercial', label: 'Comercial' },
                { value: 'residencial', label: 'Residencial' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCases.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCase(item)}
                className="pressable hover-card group text-left rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-2 flex flex-col gap-3 cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[#0B1F44]">
                  <CaseImage
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.powerLabel}`}
                    className="transition-transform duration-[300ms] ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7, 19, 43, 0.56) 0%, transparent 55%)',
                    }}
                  />
                  <div data-theme="dark" className="absolute right-2 bottom-2">
                    <Glass variant="clear" style={{ borderRadius: 6, padding: '4px 10px' }}>
                      <span className="font-heading text-[13px] font-bold text-white tabular-nums">
                        {item.powerLabel}
                      </span>
                    </Glass>
                  </div>
                </div>

                <div className="px-2 pb-2 flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                      {item.title}
                    </span>
                    <span className="text-[13px] text-[var(--text-secondary)]">
                      {item.segment} · {item.city}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--color-primary)] shrink-0 mt-1 transition-colors duration-[160ms]" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-[var(--border-hairline)]">
            <span className="text-[14px] text-[var(--text-secondary)] tabular-nums">
              Exibindo {visibleCases.length} de {SOLAR_CASES.length} projetos fotovoltaicos
              documentados.
            </span>
            <Link to="/cases">
              <Button variant="secondary">
                Ver todos os 18 cases
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. MÉTODO DE ENTREGA E CORPO TÉCNICO */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-heading text-[32px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--color-secondary)]">
              Engenharia direta com quem projeta e acompanha a obra
            </h2>
            <p className="text-[15px] leading-7 text-[var(--text-secondary)]">
              Fundada pelos engenheiros eletricistas{' '}
              <strong className="text-[var(--color-secondary)]">Douglas Barbosa</strong> e{' '}
              <strong className="text-[var(--color-secondary)]">Ricardo Corrêa</strong>, a CBE une
              experiência adquirida em grandes operações nacionais com atendimento técnico próximo e
              mão de obra própria.
            </p>
            <div className="pt-2">
              <Link to="/empresa">
                <Button variant="outline">
                  Conhecer a história da CBE
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6 flex flex-col gap-3"
              >
                <span className="font-heading text-[13px] font-bold text-[var(--color-primary)] tabular-nums">
                  ETAPA {item.step}
                </span>
                <h3 className="font-heading text-[18px] font-semibold text-[var(--color-secondary)]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-6 text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <TechnicalDivider />
        </div>
      </section>

      {/* 6. CHAMADA FINAL DE CONVERSÃO */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20">
        <div className="rounded-[var(--radius-xl)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-2">
          <div className="rounded-[var(--radius-md)] bg-[var(--surface-canvas)] border border-[var(--border-hairline)] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <h2 className="font-heading text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-secondary)]">
                Precisa de um projeto, laudo ou execução elétrica sem improvisos?
              </h2>
              <p className="text-[15px] leading-6 text-[var(--text-secondary)]">
                Converse diretamente com a engenharia da CBE para avaliar a demanda da sua
                indústria, condomínio ou empreendimento.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Button size="lg" onClick={() => openQuote()}>
                  Solicitar Proposta Técnica
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <a href={CBE_INFO.whatsappPrimaryHref} target="_blank" rel="noreferrer">
                  <Button size="lg" variant="outline">
                    WhatsApp Comercial
                  </Button>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8 flex flex-col gap-4 text-[14px] tabular-nums">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-[12px] text-[var(--text-muted)]">Telefone e WhatsApp</span>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    {CBE_INFO.phoneLandline} · {CBE_INFO.whatsappPrimary}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-[12px] text-[var(--text-muted)]">E-mail Comercial</span>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    {CBE_INFO.email}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-[12px] text-[var(--text-muted)]">Sede</span>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    {CBE_INFO.address}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Detalhe do Case */}
      <Modal
        open={Boolean(selectedCase)}
        onClose={() => setSelectedCase(null)}
        title={selectedCase?.title ?? ''}
        description={
          selectedCase
            ? `${selectedCase.segment} · ${selectedCase.city} · Potência instalada de ${selectedCase.powerLabel}`
            : undefined
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelectedCase(null)}>
              Fechar
            </Button>
            <Button
              onClick={() => {
                setSelectedCase(null)
                openQuote('fotovoltaico')
              }}
            >
              Orçar sistema semelhante
            </Button>
          </>
        }
      >
        {selectedCase && (
          <div className="flex flex-col gap-4">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[#0B1F44]">
              <CaseImage src={selectedCase.imageUrl} alt={selectedCase.title} />
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-[var(--radius-md)] bg-[var(--surface-subtle)] border border-[var(--border-hairline)] p-4 text-[13px] tabular-nums">
              <div>
                <span className="block text-[var(--text-muted)]">Potência</span>
                <span className="font-semibold text-[var(--color-secondary)]">
                  {selectedCase.powerLabel}
                </span>
              </div>
              <div>
                <span className="block text-[var(--text-muted)]">Segmento</span>
                <span className="font-semibold text-[var(--color-secondary)]">
                  {selectedCase.segment}
                </span>
              </div>
              <div>
                <span className="block text-[var(--text-muted)]">Localidade</span>
                <span className="font-semibold text-[var(--color-secondary)]">
                  {selectedCase.city}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
