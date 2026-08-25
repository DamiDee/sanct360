import { motion, AnimatePresence } from 'framer-motion'
import { Building2, BarChart3, CreditCard, Lock } from 'lucide-react'
import { OnboardingProgress } from '@/components/ui/Stepper'

const STEPS = [
  { label: 'Organization', estMins: 3 },
  { label: 'Roles', estMins: 2 },
  { label: 'Departments', estMins: 2 },
  { label: 'Admin Account', estMins: 2 },
]

interface OnboardingLayoutProps {
  currentStep: number   // 0-indexed, -1 for email gate
  children: React.ReactNode
  brandColor?: string
}

export function OnboardingLayout({ currentStep, children, brandColor = 'var(--primary)' }: OnboardingLayoutProps) {
  const stepIndex = Math.max(0, currentStep)
  const estMinsLeft = STEPS.slice(stepIndex).reduce((s, st) => s + st.estMins, 0)

  const featureItems = [
    { icon: <Building2 size={14} className="text-indigo-400" />, label: 'Multi-tenant member management' },
    { icon: <BarChart3 size={14} className="text-sky-400" />, label: 'Real-time service attendance' },
    { icon: <CreditCard size={14} className="text-emerald-400" />, label: 'Financial oversight in Naira' },
    { icon: <Lock size={14} className="text-amber-400" />, label: 'Role-based access control (RBAC)' },
  ]

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── Left panel ────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-80 xl:w-96 flex-col p-8 text-white flex-shrink-0 relative overflow-hidden justify-between"
        style={{ background: 'linear-gradient(150deg, #060C1E 0%, #0A1628 40%, #0E1F3A 70%, #091235 100%)' }}
      >
        {/* Ambient glowing orb */}
        <div
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full filter blur-3xl opacity-25 animate-pulse-glow pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4F63D2, transparent 70%)' }}
        />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center shadow-lg shadow-indigo-900/50">
            <Building2 size={16} className="text-white" strokeWidth={2} />
          </div>
          <div>
            <p className="font-bold text-sm tracking-tight leading-none">Sanctuary360</p>
            <p className="text-white/40 text-[11px] mt-0.5">Church Management Platform</p>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 my-auto py-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3"
          >
            Getting Started
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-2xl font-extrabold leading-tight tracking-tight mb-4"
          >
            Set up your ministry in minutes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-white/50 text-sm leading-relaxed"
          >
            Configure your church identity, define roles, set up departments, and create your admin account. Your draft is saved automatically.
          </motion.p>

          {/* Feature list with Lucide vector icons */}
          <div className="mt-8 space-y-3">
            {featureItems.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="text-xs text-white/80 font-medium flex items-center gap-2.5"
              >
                <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/10">
                  {feat.icon}
                </div>
                <span>{feat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        {currentStep >= 0 && (
          <div className="relative z-10 pt-6 border-t border-white/10">
            <p className="text-xs text-white/40 mb-3 font-semibold uppercase tracking-wider">Your Progress</p>
            <div className="flex gap-1.5">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-1.5 rounded-full transition-all duration-300"
                  style={{
                    background: i <= stepIndex ? 'var(--accent)' : 'rgba(255,255,255,0.12)',
                  }}
                />
              ))}
            </div>
            <p className="text-xs text-white/40 mt-2 font-medium">
              ~{estMinsLeft} min remaining
            </p>
          </div>
        )}
      </div>

      {/* ── Right panel ────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-[var(--bg)] min-h-screen overflow-y-auto">
        {/* Top bar */}
        <div className="bg-white border-b border-[var(--border-subtle)] px-6 py-4 flex-shrink-0">
          <div className="flex items-center gap-2.5 mb-4 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center">
              <Building2 size={15} className="text-white" />
            </div>
            <span className="font-bold text-sm text-slate-900">Sanctuary360</span>
          </div>

          {currentStep >= 0 && (
            <OnboardingProgress
              current={currentStep + 1}
              total={4}
              stepLabel={STEPS[Math.min(currentStep, 3)]?.label ?? 'Setup'}
              estMinutes={estMinsLeft}
            />
          )}
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-start justify-center px-4 md:px-8 py-8">
          <div className="w-full max-w-2xl md:max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-4 text-xs text-slate-400 flex-shrink-0 font-medium">
          © {new Date().getFullYear()} Rhealm Technology Ltd. Draft saved automatically.
        </div>
      </div>
    </div>
  )
}
