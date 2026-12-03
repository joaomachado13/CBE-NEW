import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Button } from './Button'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

/**
 * Modal centrado (exceção documentada para transform-origin: center).
 * Entra com scale(0.95) -> 1 e opacity 0 -> 1 via @starting-style.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
}: ModalProps) {
  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="fixed inset-0 bg-[#07132B]/60 backdrop-blur-[2px] transition-opacity duration-[200ms] ease-out"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          'dialog-surface relative z-10 w-full max-w-[520px] rounded-[var(--radius-xl)] bg-[var(--surface-canvas)]',
          'border border-[var(--border-hairline)] shadow-[var(--shadow-lg)] overflow-hidden',
          className
        )}
      >
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex flex-col gap-1">
            <h3
              id="modal-title"
              className="font-heading text-[20px] font-semibold text-[var(--color-secondary)] leading-7"
            >
              {title}
            </h3>
            {description && (
              <p className="text-[14px] text-[var(--text-secondary)] leading-5">{description}</p>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-8 px-0 shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 bg-[var(--surface-subtle)] border-t border-[var(--border-hairline)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
