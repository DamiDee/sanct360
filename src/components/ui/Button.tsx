import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline' | 'accent' | 'success'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  asChild?: boolean
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:   'bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-sm shadow-blue-800/20',
  secondary: 'bg-navy-800 hover:bg-navy-700 text-white shadow-sm',
  accent:    'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-sm shadow-indigo-500/20',
  ghost:     'bg-transparent hover:bg-slate-100 text-slate-700',
  danger:    'bg-[var(--danger)] hover:bg-crimson-600 text-white shadow-sm shadow-red-500/20',
  success:   'bg-[var(--success)] hover:bg-emerald-600 text-white shadow-sm shadow-green-500/20',
  outline:   'border border-[var(--border)] bg-white hover:bg-slate-50 text-slate-700 hover:border-slate-300',
}

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'h-7 px-2.5 text-xs gap-1.5 rounded-md',
  sm: 'h-8 px-3.5 text-xs font-semibold gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm font-semibold gap-2 rounded-[10px]',
  lg: 'h-12 px-6 text-sm font-semibold gap-2.5 rounded-[10px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  asChild = false,
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  const isDisabled = disabled || loading

  return (
    <motion.span
      whileHover={isDisabled ? {} : { y: -1, scale: 1.005 }}
      whileTap={isDisabled ? {} : { y: 0, scale: 0.97 }}
      transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      className={cn('inline-flex', fullWidth && 'w-full')}
      style={{ display: 'inline-flex' }}
    >
      <Comp
        {...props}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
      >
        {loading && <Loader2 className="animate-spin flex-shrink-0" size={size === 'xs' || size === 'sm' ? 13 : 15} />}
        {!loading && icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
        {children}
        {!loading && icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
      </Comp>
    </motion.span>
  )
}
