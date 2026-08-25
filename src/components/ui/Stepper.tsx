import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Step {
  id: string
  label: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number    // 0-indexed
  className?: string
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn('flex items-center', className)}>
      {steps.map((step, i) => {
        const isComplete = i < currentStep
        const isActive = i === currentStep
        const isLast = i === steps.length - 1

        return (
          <div key={step.id} className="flex items-center flex-1 min-w-0">
            {/* Step circle */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="relative">
                <motion.div
                  className={cn(
                    'w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300',
                    isComplete && 'bg-brand-500 text-white',
                    isActive && 'bg-navy-900 text-white ring-4 ring-brand-100',
                    !isComplete && !isActive && 'bg-slate-100 text-slate-400'
                  )}
                  animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <AnimatePresence mode="wait">
                    {isComplete ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.25, type: 'spring', stiffness: 400 }}
                      >
                        <Check size={16} strokeWidth={2.5} />
                      </motion.div>
                    ) : (
                      <motion.span
                        key="number"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {i + 1}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
              {/* Label below circle */}
              <span className={cn(
                'mt-1.5 text-xs font-medium text-center leading-tight max-w-16 hidden sm:block',
                isActive ? 'text-navy-900' :
                isComplete ? 'text-brand-600' : 'text-slate-400'
              )}>
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div className="flex-1 mx-2 h-0.5 rounded-full bg-slate-200 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-brand-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: isComplete ? '100%' : '0%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// Compact linear progress bar version for the onboarding header
interface OnboardingProgressProps {
  current: number    // 1-indexed step number
  total: number
  stepLabel: string
  estMinutes?: number
  className?: string
}

export function OnboardingProgress({ current, total, stepLabel, estMinutes, className }: OnboardingProgressProps) {
  const pct = ((current - 1) / total) * 100

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-2 text-sm">
        <span className="font-medium text-slate-700">{stepLabel}</span>
        <span className="text-slate-500 text-xs">
          Step {current} of {total}
          {estMinutes && ` · ~${estMinutes} min left`}
        </span>
      </div>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-brand-500"
              initial={{ width: 0 }}
              animate={{ width: i < current ? '100%' : '0%' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
