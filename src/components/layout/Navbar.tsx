import * as React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu as MenuIcon, Phone, ArrowUpRight } from 'lucide-react'
import { Glass, Sheet } from 'glisse'
import { Button } from '../ui'
import { CBE_INFO } from '../../data/cbeData'
import { cn } from '../../lib/cn'

export interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void
}

const NAV_LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/empresa', label: 'Empresa' },
  { to: '/produtos-e-servicos', label: 'Serviços' },
  { to: '/cases', label: 'Cases' },
  { to: '/parceiros', label: 'Parceiros' },
  { to: '/contato', label: 'Contato' },
]

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-[1200px] pointer-events-auto">
          <Glass
            variant="regular"
            style={{ borderRadius: 16 }}
            className="h-16 px-4 sm:px-5 flex items-center justify-between gap-4 shadow-[var(--shadow-sm)]"
          >
            <Link
              to="/"
              className="flex items-center gap-3 shrink-0 rounded-[var(--radius-md)] focus-visible:outline-2"
              aria-label="CBE | Corrêa Barbosa Engenharia — Página Inicial"
            >
              <img
                src="/assets/logos/cbe-logo-horizontal-claro.png"
                alt="CBE | Corrêa Barbosa Engenharia"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <nav
              aria-label="Navegação principal"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'relative h-9 px-3 rounded-[var(--radius-md)] inline-flex items-center text-[14px] font-medium transition-colors duration-[160ms] ease-out',
                      isActive
                        ? 'text-[var(--color-primary)] bg-[var(--color-primary-subtle)]/80'
                        : 'text-[var(--color-secondary)] hover:text-[var(--color-primary)] hover:bg-black/[0.04]'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[var(--color-accent)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={CBE_INFO.phoneLandlineHref}
                className="hidden xl:inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] text-[13px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] tabular-nums transition-colors duration-[160ms]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                <span>{CBE_INFO.phoneLandline}</span>
              </a>

              <Button
                size="sm"
                onClick={() => onOpenQuote()}
                className="hidden sm:inline-flex h-9 px-4"
              >
                Solicitar Orçamento
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menu de navegação"
                className="pressable lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-white/70 text-[var(--color-secondary)] cursor-pointer"
              >
                <MenuIcon className="h-4 w-4" />
              </button>
            </div>
          </Glass>
        </div>
      </header>

      {/* Mobile Navigation Sheet (Glisse Liquid Glass) */}
      <Sheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        title="Navegação"
        closeButton
        handle
      >
        <div className="flex flex-col gap-2 px-4 pb-6 pt-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'h-11 px-4 rounded-[var(--radius-md)] flex items-center justify-between text-[15px] font-medium transition-colors duration-[160ms]',
                  isActive
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-secondary)] hover:bg-black/[0.04]'
                )
              }
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </NavLink>
          ))}

          <NavLink
            to="/trabalhe-conosco"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'h-11 px-4 rounded-[var(--radius-md)] flex items-center justify-between text-[15px] font-medium transition-colors duration-[160ms]',
                isActive
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'text-[var(--color-secondary)] hover:bg-black/[0.04]'
              )
            }
          >
            <span>Trabalhe Conosco</span>
            <ArrowUpRight className="h-4 w-4 opacity-60" />
          </NavLink>

          <div className="mt-3 pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-3">
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileOpen(false)
                onOpenQuote()
              }}
            >
              Solicitar Orçamento
            </Button>
            <div className="flex items-center justify-between text-[13px] text-[var(--text-secondary)] tabular-nums px-1">
              <span>{CBE_INFO.phoneLandline}</span>
              <span>{CBE_INFO.whatsappPrimary}</span>
            </div>
          </div>
        </div>
      </Sheet>
    </>
  )
}
