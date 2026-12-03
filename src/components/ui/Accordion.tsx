import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface AccordionItemData {
  id: string
  title: string
  subtitle?: string
  content: React.ReactNode
}

export interface AccordionProps {
  items: AccordionItemData[]
  defaultOpenId?: string
  className?: string
}

export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId ?? items[0]?.id ?? null)

  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--surface-canvas)] divide-y divide-[var(--border-hairline)] overflow-hidden',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[var(--surface-subtle)]/70 transition-colors duration-[160ms] ease-out"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-[16px] font-semibold text-[var(--color-secondary)]">
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="text-[13px] text-[var(--text-secondary)]">{item.subtitle}</span>
                )}
              </div>
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-[var(--text-secondary)] shrink-0 transition-transform duration-[200ms] ease-out',
                  isOpen && 'rotate-180 text-[var(--color-primary)]'
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-[14px] text-[var(--text-secondary)] leading-6">
                {item.content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
