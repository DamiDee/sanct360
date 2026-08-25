import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, RefreshCw, Inbox, Search, FolderOpen } from 'lucide-react'
import { Button } from './Button'

// ── Empty State ───────────────────────────────────────────────
interface EmptyStateProps {
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
    icon?: React.ReactNode
  }
  icon?: React.ReactNode
  className?: string
  compact?: boolean
}

export function EmptyState({ title, description, action, icon, className, compact = false }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        compact ? 'py-10 px-6' : 'py-16 px-8',
        className
      )}
    >
      <div className={cn(
        'rounded-2xl flex items-center justify-center mb-4 text-slate-400',
        compact ? 'w-12 h-12 bg-slate-50' : 'w-16 h-16 bg-slate-50'
      )}>
        {icon ?? <Inbox size={compact ? 22 : 28} />}
      </div>
      <h3 className="text-sm font-bold text-slate-800 mb-1.5">{title}</h3>
      {description && (
        <p className="text-xs text-slate-500 max-w-xs leading-relaxed mb-5">{description}</p>
      )}
      {action && (
        <Button size="sm" onClick={action.onClick} icon={action.icon} variant="outline">
          {action.label}
        </Button>
      )}
    </motion.div>
  )
}

// ── No Search Results ─────────────────────────────────────────
export function NoResultsState({ query, onClear }: { query: string; onClear?: () => void }) {
  return (
    <EmptyState
      icon={<Search size={24} />}
      title={`No results for "${query}"`}
      description="Try different keywords or adjust your filters."
      action={onClear ? { label: 'Clear search', onClick: onClear } : undefined}
    />
  )
}

// ── Loading State (Skeleton) ──────────────────────────────────
interface LoadingStateProps {
  rows?: number
  type?: 'table' | 'cards' | 'minimal'
  className?: string
}

function SkeletonTableRow() {
  return (
    <div className="flex items-center gap-4 px-5 py-4 border-b border-[var(--border-subtle)] last:border-0">
      <div className="shimmer w-9 h-9 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="shimmer h-3.5 w-40 rounded-full" />
        <div className="shimmer h-3 w-28 rounded-full" />
      </div>
      <div className="shimmer h-6 w-16 rounded-full" />
      <div className="shimmer h-3 w-20 rounded-full hidden sm:block" />
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-[var(--border)] p-5 space-y-3">
      <div className="shimmer h-3.5 w-24 rounded-full" />
      <div className="shimmer h-8 w-16 rounded-lg" />
      <div className="shimmer h-3 w-32 rounded-full" />
    </div>
  )
}

export function LoadingState({ rows = 5, type = 'table', className }: LoadingStateProps) {
  if (type === 'cards') {
    return (
      <div className={cn('grid grid-cols-2 sm:grid-cols-4 gap-4 p-5', className)}>
        {Array.from({ length: rows }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (type === 'minimal') {
    return (
      <div className={cn('space-y-3 p-5', className)}>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="shimmer h-10 rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className={className}>
      {Array.from({ length: rows }).map((_, i) => <SkeletonTableRow key={i} />)}
    </div>
  )
}

// ── Page Loading ──────────────────────────────────────────────
export function PageLoading() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-[var(--primary)] flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
          />
        </div>
        <p className="text-sm text-slate-500 font-medium">Loading…</p>
      </div>
    </div>
  )
}

// ── Error State ───────────────────────────────────────────────
interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We encountered an error loading this data. Please try again.',
  onRetry,
  className
}: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col items-center justify-center text-center py-16 px-8', className)}
    >
      <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-4 text-[var(--danger)]">
        <AlertCircle size={26} />
      </div>
      <h3 className="text-sm font-bold text-slate-800 mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 max-w-xs leading-relaxed mb-5">{message}</p>
      {onRetry && (
        <Button size="sm" variant="outline" onClick={onRetry} icon={<RefreshCw size={14} />}>
          Try again
        </Button>
      )}
    </motion.div>
  )
}

// ── Coming Soon (for unimplemented pages) ─────────────────────
interface ComingSoonProps {
  feature: string
  description?: string
  eta?: string
}

export function ComingSoonState({ feature, description, eta }: ComingSoonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-20 px-8"
    >
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[var(--primary-muted)] to-[var(--accent-muted)] flex items-center justify-center">
          <FolderOpen size={32} className="text-[var(--accent)]" />
        </div>
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 0.9, 1] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center"
        >
          ✦
        </motion.div>
      </div>
      <h2 className="text-xl font-bold text-slate-900 mb-2">{feature}</h2>
      <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-3">
        {description ?? `${feature} is currently in development and will be available soon.`}
      </p>
      {eta && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent-muted)] text-[var(--accent)] text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          {eta}
        </span>
      )}
    </motion.div>
  )
}
