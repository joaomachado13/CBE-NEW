import { cn } from '../../lib/cn'

export interface TechnicalDividerProps {
  className?: string
  dark?: boolean
  thickness?: '1px' | '2px'
}

/**
 * Assinatura Gráfica Proprietária — Linha Técnica CBE:
 * Linha horizontal fina em #0B1F44 (ou branco 24% no dark) com filete #E00A17 nos últimos 6% à direita.
 */
export function TechnicalDivider({
  className,
  dark = false,
  thickness = '2px',
}: TechnicalDividerProps) {
  return (
    <div
      className={cn('w-full flex items-center overflow-hidden', className)}
      style={{ height: thickness }}
      role="separator"
      aria-orientation="horizontal"
    >
      <div
        className="flex-1 h-full"
        style={{
          backgroundColor: dark ? 'rgba(248, 250, 252, 0.24)' : 'var(--p-navy-900)',
        }}
      />
      <div
        className="h-full shrink-0"
        style={{
          width: '6%',
          minWidth: '24px',
          maxWidth: '64px',
          backgroundColor: 'var(--color-accent)',
        }}
      />
    </div>
  )
}
