import { Link, useOutletContext } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button, Card, TechnicalDivider } from '../components/ui'
import type { SiteLayoutContext } from '../components/layout/SiteLayout'

export interface PhaseTwoPreviewPageProps {
  title: string
  description: string
  plannedItems: string[]
  quoteService?: string
}

export function PhaseTwoPreviewPage({
  title,
  description,
  plannedItems,
  quoteService,
}: PhaseTwoPreviewPageProps) {
  const { openQuote } = useOutletContext<SiteLayoutContext>()

  return (
    <div>
      <section
        data-theme="dark"
        className="section-dark bg-[var(--surface-canvas)] text-[var(--text-primary)] pt-32 pb-16"
      >
        <div className="mx-auto max-w-[1200px] px-6 flex flex-col gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70 hover:text-white transition-colors duration-[160ms] self-start"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar para a Home</span>
          </Link>
          <h1 className="font-heading text-[36px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-white max-w-[760px]">
            {title}
          </h1>
          <p className="text-[16px] leading-7 text-white/75 max-w-[640px]">{description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <Card className="p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-heading text-[12px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Rota estruturada · Fase 2
            </span>
            <h2 className="font-heading text-[22px] font-bold text-[var(--color-secondary)]">
              Conteúdo previsto para esta página
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[14px] text-[var(--text-secondary)]">
            {plannedItems.map((item) => (
              <li
                key={item}
                className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-3 text-[var(--text-primary)]"
              >
                {item}
              </li>
            ))}
          </ul>

          <TechnicalDivider />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link to="/">
              <Button variant="secondary">
                <ArrowLeft className="h-4 w-4" />
                Voltar para a Home
              </Button>
            </Link>
            <Button onClick={() => openQuote(quoteService)}>
              Solicitar Orçamento
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </section>
    </div>
  )
}
