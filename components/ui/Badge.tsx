import { cn } from '@/lib/utils'

type Variant = 'navy' | 'amber' | 'green' | 'subtle'

interface BadgeProps {
  children: React.ReactNode
  variant?: Variant
  className?: string
}

const variantClasses: Record<Variant, string> = {
  navy:   'bg-brand-navy/10 text-brand-navy',
  amber:  'bg-brand-amber/10 text-brand-amber',
  green:  'bg-brand-success/10 text-brand-success',
  subtle: 'bg-brand-surface2 text-brand-text2',
}

export function Badge({ children, variant = 'navy', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold',
      variantClasses[variant],
      className
    )}>
      {children}
    </span>
  )
}
