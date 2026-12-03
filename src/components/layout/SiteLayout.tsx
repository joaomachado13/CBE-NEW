import * as React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { QuoteModal } from './QuoteModal'

export interface SiteLayoutContext {
  openQuote: (defaultService?: string) => void
}

export function SiteLayout() {
  const { pathname, hash } = useLocation()
  const [quoteOpen, setQuoteOpen] = React.useState(false)
  const [quoteService, setQuoteService] = React.useState<string>('projetos-e-laudos')

  const openQuote = React.useCallback((service?: string) => {
    if (service) setQuoteService(service)
    setQuoteOpen(true)
  }, [])

  React.useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      <Navbar onOpenQuote={openQuote} />
      <main className="flex-1">
        <Outlet context={{ openQuote } satisfies SiteLayoutContext} />
      </main>
      <Footer />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={quoteService}
      />
    </div>
  )
}
