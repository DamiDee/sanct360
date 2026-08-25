import { cn, formatPercent } from '@/lib/utils'
import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number         // current value
  max: number           // max value
  label?: string
  valueLabel?: string   // formatted value display
  maxLabel?: string     // formatted max display
  color?: 'brand' | 'emerald' | 'amber' | 'crimson'
  size?: 'sm' | 'md' | 'lg'
  showPercent?: boolean
  animated?: boolean
  className?: string
}

const colorClasses = {
  brand: 'bg-brand-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  crimson: 'bg-crimson-500',
}

const heightClasses = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
}

export function ProgressBar({
  value, max, label, valueLabel, maxLabel,
  color = 'brand', size = 'md', showPercent = false,
  animated = true, className,
}: ProgressBarProps) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100))

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercent || valueLabel) && (
        <div className="flex justify-between items-center mb-1.5 text-xs text-slate-500">
          {label && <span className="font-medium text-slate-700">{label}</span>}
          {showPercent && <span className="font-semibold text-slate-700">{pct}%</span>}
          {valueLabel && maxLabel && !showPercent && (
            <span>{valueLabel} / {maxLabel}</span>
          )}
        </div>
      )}
      <div className={cn('w-full rounded-full bg-slate-100', heightClasses[size])}>
        <motion.div
          className={cn('rounded-full', heightClasses[size], colorClasses[color])}
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        />
      </div>
    </div>
  )
}

// Budget progress bar — specialized version for finance page
interface BudgetProgressBarProps {
  actual: number
  budget: number
  label?: string
  className?: string
}

export function BudgetProgressBar({ actual, budget, label, className }: BudgetProgressBarProps) {
  const pct = budget === 0 ? 0 : Math.min(100, (actual / budget) * 100)
  const overBudget = actual > budget
  const color = pct >= 90 ? 'crimson' : pct >= 70 ? 'amber' : 'emerald'

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-700">{label}</span>
          <span className={cn(
            'text-xs font-semibold',
            overBudget ? 'text-crimson-600' : 'text-emerald-600'
          )}>
            {Math.round(pct)}% {overBudget ? 'over budget' : 'of budget'}
          </span>
        </div>
      )}
      <div className="w-full h-2 rounded-full bg-slate-100">
        <motion.div
          className={cn('h-2 rounded-full', colorClasses[color])}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(pct, 100)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
