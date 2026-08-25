import { cn } from '@/lib/utils'
import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  sub?: string
  trend?: number        // percentage change
  icon?: React.ReactNode
  loading?: boolean
  variant?: 'default' | 'brand' | 'navy' | 'accent' | 'success'
  className?: string
  size?: 'sm' | 'md'
}

const variants = {
  default: { card: 'bg-white border border-[var(--border)]', label: 'text-slate-500', value: 'text-slate-900', icon: 'bg-slate-100 text-slate-500' },
  brand:   { card: 'bg-[var(--primary)] border border-[var(--primary-hover)]', label: 'text-blue-200', value: 'text-white', icon: 'bg-white/15 text-white' },
  navy:    { card: 'bg-navy-900 border border-navy-800', label: 'text-slate-400', value: 'text-white', icon: 'bg-white/10 text-white' },
  accent:  { card: 'bg-[var(--accent)] border border-indigo-600', label: 'text-indigo-200', value: 'text-white', icon: 'bg-white/15 text-white' },
  success: { card: 'bg-[var(--success)] border border-emerald-600', label: 'text-emerald-100', value: 'text-white', icon: 'bg-white/15 text-white' },
}

// Animated number counter hook
function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionVal = useMotionValue(0)
  const springVal = useSpring(motionVal, { damping: 40, stiffness: 200, restDelta: 0.5 })
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, motionVal, value])

  useEffect(() => {
    return springVal.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = Math.round(v).toLocaleString('en-NG')
      }
    })
  }, [springVal])

  return <span ref={ref} className={className}>0</span>
}

export function StatCard({
  label, value, sub, trend, icon, loading = false, variant = 'default', className, size = 'md'
}: StatCardProps) {
  const v = variants[variant]
  const isNumeric = typeof value === 'number'
  const isMini = size === 'sm'

  if (loading) {
    return (
      <div className={cn('rounded-2xl p-5 shadow-sm', v.card, className)}>
        <div className="shimmer h-3 w-20 rounded-full mb-3" />
        <div className="shimmer h-8 w-16 rounded-lg mb-2" />
        <div className="shimmer h-3 w-24 rounded-full" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        'rounded-2xl shadow-sm overflow-hidden',
        isMini ? 'p-4' : 'p-5',
        v.card,
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className={cn('text-xs font-semibold tracking-tight uppercase', v.label)}>{label}</p>
        {icon && (
          <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0', v.icon)}>
            {icon}
          </div>
        )}
      </div>

      <div className={cn('font-bold tracking-tight leading-none mb-1.5', isMini ? 'text-2xl' : 'text-3xl', v.value)}>
        {isNumeric ? (
          <AnimatedNumber value={value} />
        ) : (
          value
        )}
      </div>

      <div className="flex items-center gap-1.5">
        {trend !== undefined && (
          <span className={cn(
            'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full',
            trend >= 0
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-red-100 text-red-600'
          )}>
            {trend >= 0
              ? <TrendingUp size={10} />
              : <TrendingDown size={10} />
            }
            {Math.abs(trend).toFixed(1)}%
          </span>
        )}
        {sub && (
          <p className={cn('text-xs', v.label)}>{sub}</p>
        )}
      </div>
    </motion.div>
  )
}
