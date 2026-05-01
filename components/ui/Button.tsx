import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

type Variant = 'primary' | 'amber' | 'outline' | 'ghost'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  asChild?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'btn-primary',
  amber:   'btn-amber',
  outline: 'btn-outline',
  ghost:   'btn-ghost',
}

const sizeClasses: Record<Size, string> = {
  sm: '!px-4 !py-2.5 !text-xs',
  md: '',
  lg: '!px-8 !py-4 !text-base',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  )
)
Button.displayName = 'Button'

export { Button }
