import * as React from 'react'
import { cn } from '../lib/cn'

export interface CaseImageProps {
  src: string
  alt: string
  className?: string
}

/**
 * Imagem de case com fallback técnico limpo caso o servidor legado bloqueie hotlink ou demore.
 */
export function CaseImage({ src, alt, className }: CaseImageProps) {
  const [failed, setFailed] = React.useState(false)

  if (failed) {
    return (
      <div
        className={cn(
          'w-full h-full flex flex-col items-center justify-center gap-3 bg-[#0B1F44] text-white/75 p-6 text-center',
          className
        )}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248, 250, 252, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(248, 250, 252, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <img
          src="/assets/logos/cbe-logo-horizontal-escuro.png"
          alt="CBE"
          className="h-8 w-auto opacity-80"
        />
        <span className="text-[12px] text-white/60">{alt}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn('w-full h-full object-cover', className)}
    />
  )
}
