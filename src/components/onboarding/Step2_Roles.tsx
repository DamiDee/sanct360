import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, ArrowRight, ArrowLeft, Lock, ChevronDown, ChevronUp, Check, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { DEFAULT_ROLES } from '@/data/org'
import { cn } from '@/lib/utils'
import type { Role } from '@/types'

interface Step2Props {
  defaultValues?: Role[]
  onNext: (roles: Role[]) => void
  onBack: () => void
}

export function Step2Roles({ defaultValues, onNext, onBack }: Step2Props) {
  const [roles, setRoles] = useState<Role[]>(defaultValues ?? DEFAULT_ROLES)
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>('pastor_admin')

  const togglePermission = (roleId: string, permKey: string) => {
    setRoles(prev => prev.map(r => {
      if (r.id !== roleId || r.isSystem) return r
      return {
        ...r,
        permissions: r.permissions.map(p =>
          p.key === permKey ? { ...p, enabled: !p.enabled } : p
        ),
      }
    }))
  }

  const toggleAllInRole = (roleId: string, enableAll: boolean) => {
    setRoles(prev => prev.map(r => {
      if (r.id !== roleId || r.isSystem) return r
      return {
        ...r,
        permissions: r.permissions.map(p => ({ ...p, enabled: enableAll })),
      }
    }))
  }

  const handleSubmit = () => onNext(roles)

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[var(--primary-muted)] text-[var(--primary)] flex items-center justify-center flex-shrink-0 shadow-sm border border-[var(--border-subtle)]">
          <Shield size={22} strokeWidth={1.8} />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Step 2 of 4</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Roles & Permissions</h2>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">
            Define access levels for your ministry team. The Super Administrator role retains full access by default.
          </p>
        </div>
      </div>

      {/* Role Cards List */}
      <div className="space-y-4">
        {roles.map((role) => {
          const isExpanded = expandedRoleId === role.id
          const enabledCount = role.permissions.filter(p => p.enabled).length
          const total = role.permissions.length
          const isAllEnabled = enabledCount === total

          return (
            <motion.div
              key={role.id}
              layout
              className={cn(
                'bg-white border rounded-2xl overflow-hidden transition-all duration-200 shadow-sm',
                isExpanded ? 'border-[var(--accent)] ring-2 ring-[var(--accent-muted)]' : 'border-[var(--border)] hover:border-slate-300'
              )}
            >
              {/* Header Button */}
              <button
                type="button"
                onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={cn(
                    'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-xs',
                    role.id === 'super_admin' ? 'bg-slate-900 text-white' :
                    role.id === 'pastor_admin' ? 'bg-[var(--primary-muted)] text-[var(--primary)]' :
                    'bg-slate-100 text-slate-600'
                  )}>
                    {role.isSystem ? <Lock size={15} /> : <SlidersHorizontal size={15} />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 tracking-tight">{role.name}</span>
                      {role.isSystem && (
                        <Badge size="xs" variant="navy">
                          <Lock size={10} className="mr-0.5" /> Locked
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5 font-medium">{role.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <span className="text-xs font-bold text-slate-600 px-2.5 py-1 rounded-full bg-slate-100">
                    {enabledCount} / {total} permissions
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-600">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>
              </button>

              {/* Permissions Grid Panel */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)] bg-[var(--surface-2)] space-y-4">

                      {/* Quick Toggle Action Bar for non-system roles */}
                      {!role.isSystem && (
                        <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Configure Access Grants</span>
                          <button
                            type="button"
                            onClick={() => toggleAllInRole(role.id, !isAllEnabled)}
                            className="text-xs font-bold text-[var(--accent)] hover:underline cursor-pointer"
                          >
                            {isAllEnabled ? 'Deselect All' : 'Select All'}
                          </button>
                        </div>
                      )}

                      {/* Spacious 2-Column Responsive Permission Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {role.permissions.map((perm) => (
                          <div
                            key={perm.key}
                            onClick={() => !role.isSystem && togglePermission(role.id, perm.key)}
                            className={cn(
                              'flex items-center justify-between p-3 rounded-xl border transition-all duration-150 select-none',
                              perm.enabled
                                ? 'bg-white border-[var(--accent-muted)] shadow-xs'
                                : 'bg-white/60 border-[var(--border-subtle)] opacity-70',
                              !role.isSystem && 'cursor-pointer hover:border-[var(--accent)] hover:shadow-sm',
                              role.isSystem && 'cursor-default'
                            )}
                          >
                            <span className="text-xs font-semibold text-slate-800 pr-2">{perm.label}</span>

                            {/* Toggle Switch Pill */}
                            <div className={cn(
                              'relative w-9 h-5 rounded-full transition-colors flex-shrink-0 flex items-center p-0.5',
                              perm.enabled ? 'bg-[var(--accent)]' : 'bg-slate-200'
                            )}>
                              <motion.div
                                layout
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className={cn(
                                  'w-4 h-4 rounded-full bg-white shadow-xs flex items-center justify-center text-[10px]',
                                  perm.enabled ? 'ml-auto text-[var(--accent)]' : 'mr-auto'
                                )}
                              >
                                {perm.enabled && <Check size={10} strokeWidth={3} />}
                              </motion.div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      {/* Footer Navigation */}
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onBack} icon={<ArrowLeft size={16} />} size="lg" className="flex-1">
          Back
        </Button>
        <Button onClick={handleSubmit} size="lg" className="flex-2 flex-1" icon={<ArrowRight size={16} />} iconPosition="right">
          Save & Continue
        </Button>
      </div>
    </div>
  )
}
