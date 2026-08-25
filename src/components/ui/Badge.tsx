import { cn } from '@/lib/utils'
import type { JourneyStage } from '@/types'
import React from 'react'

export type BadgeVariant =
  | 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'navy' | 'brand' | 'accent'
  | JourneyStage

interface BadgeProps {
  variant?: BadgeVariant
  children?: React.ReactNode
  className?: string
  size?: 'xs' | 'sm' | 'md'
  dot?: boolean
  outline?: boolean
  icon?: React.ReactNode
}

const variantSolid: Record<BadgeVariant, string> = {
  default:     'bg-slate-100 text-slate-600 border border-slate-200',
  success:     'bg-[var(--success-muted)] text-[var(--success)] border border-emerald-200',
  warning:     'bg-[var(--warning-muted)] text-[var(--warning)] border border-amber-200',
  danger:      'bg-[var(--danger-muted)] text-[var(--danger)] border border-red-200',
  info:        'bg-sky-50 text-sky-700 border border-sky-200',
  purple:      'bg-purple-50 text-purple-700 border border-purple-200',
  navy:        'bg-navy-900 text-white border border-navy-800',
  brand:       'bg-[var(--primary-muted)] text-[var(--primary)] border border-blue-200',
  accent:      'bg-[var(--accent-muted)] text-[var(--accent)] border border-indigo-200',
  visitor:     'bg-purple-50 text-purple-700 border border-purple-200',
  first_timer: 'bg-sky-50 text-sky-700 border border-sky-200',
  new_convert: 'bg-amber-50 text-amber-700 border border-amber-200',
  member:      'bg-emerald-50 text-emerald-700 border border-emerald-200',
  worker:      'bg-[var(--primary-muted)] text-[var(--primary)] border border-blue-200',
}

const dotColors: Record<BadgeVariant, string> = {
  default:     'bg-slate-400',
  success:     'bg-emerald-500',
  warning:     'bg-amber-500',
  danger:      'bg-red-500',
  info:        'bg-sky-500',
  purple:      'bg-purple-500',
  navy:        'bg-white',
  brand:       'bg-[var(--primary)]',
  accent:      'bg-[var(--accent)]',
  visitor:     'bg-purple-500',
  first_timer: 'bg-sky-500',
  new_convert: 'bg-amber-500',
  member:      'bg-emerald-500',
  worker:      'bg-[var(--primary)]',
}

const JOURNEY_LABELS: Record<JourneyStage, string> = {
  visitor:     'Visitor',
  first_timer: 'First Timer',
  new_convert: 'New Convert',
  member:      'Member',
  worker:      'Worker',
}

const sizeMap = {
  xs: 'px-1.5 py-0.5 text-[10px] gap-1',
  sm: 'px-2 py-0.5 text-xs gap-1',
  md: 'px-2.5 py-1 text-xs gap-1.5',
}

export function Badge({
  variant = 'default',
  children,
  className,
  size = 'md',
  dot = false,
  icon,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold tracking-tight select-none',
        sizeMap[size],
        variantSolid[variant],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />
      )}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  )
}

// Convenience: Journey Stage Badge
export function JourneyBadge({ stage, size = 'md' }: { stage: JourneyStage; size?: 'xs' | 'sm' | 'md' }) {
  return (
    <Badge variant={stage} size={size} dot>
      {JOURNEY_LABELS[stage]}
    </Badge>
  )
}

// Status Dot
type StatusVariant = 'active' | 'inactive' | 'pending' | 'complete' | 'warning'
const statusDot: Record<StatusVariant, string> = {
  active:   'bg-emerald-500',
  inactive: 'bg-slate-300',
  pending:  'bg-amber-500',
  complete: 'bg-[var(--accent)]',
  warning:  'bg-red-500',
}

export function StatusDot({ variant = 'active', label, size = 8, className }: {
  variant?: StatusVariant; label?: string; size?: number; className?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className={cn('rounded-full flex-shrink-0', statusDot[variant])} style={{ width: size, height: size }} />
      {label && <span className="text-sm text-slate-600">{label}</span>}
    </span>
  )
}
