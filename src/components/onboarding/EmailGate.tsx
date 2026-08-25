import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, RefreshCcw } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useOnboardingStore } from '@/stores/onboardingStore'

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

type Fields = z.infer<typeof schema>

interface EmailGateProps {
  onContinue: (email: string, isResume: boolean) => void
}

export function EmailGate({ onContinue }: EmailGateProps) {
  const { resumeDraft } = useOnboardingStore()
  const [hasDraft, setHasDraft] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const { register, handleSubmit, formState: { errors }, getValues } = useForm<Fields>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: Fields) => {
    setIsChecking(true)
    await new Promise(r => setTimeout(r, 350))
    const draft = resumeDraft(data.email)
    if (draft && draft.currentStep !== 'complete') {
      setHasDraft(true)
    } else {
      setHasDraft(false)
      onContinue(data.email, false)
    }
    setIsChecking(false)
  }

  const email = getValues('email')

  return (
    <div>
      <div className="mb-8">
        <div className="w-12 h-12 rounded-2xl bg-[var(--primary-muted)] border border-[var(--border-subtle)] flex items-center justify-center mb-4 text-[var(--primary)]">
          <Mail size={22} />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">Welcome to Sanctuary360</h2>
        <p className="text-slate-500 text-sm leading-relaxed font-medium">
          Enter your email to get started. If you have an existing setup in progress, we'll pick up right where you left off.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          {...register('email')}
          label="Work email address"
          type="email"
          placeholder="pastor@yourchurch.org"
          error={errors.email?.message}
          required
          autoFocus
          leftIcon={<Mail size={15} />}
        />

        {hasDraft === null || hasDraft === false ? (
          <Button
            type="submit"
            loading={isChecking}
            fullWidth
            size="lg"
            icon={<ArrowRight size={16} />}
            iconPosition="right"
          >
            Continue
          </Button>
        ) : null}
      </form>

      {hasDraft && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl"
        >
          <p className="text-sm font-bold text-amber-900 mb-1 tracking-tight">Continue where you left off?</p>
          <p className="text-xs text-amber-700 mb-3 font-medium">
            We found an in-progress setup for <strong>{email}</strong>. Would you like to resume it?
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => onContinue(email, true)}
              icon={<RefreshCcw size={14} />}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              Resume Setup
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setHasDraft(false)
                onContinue(email, false)
              }}
              className="text-amber-800 hover:bg-amber-100"
            >
              Start Fresh
            </Button>
          </div>
        </motion.div>
      )}

      <p className="mt-6 text-xs text-slate-400 text-center font-medium">
        Already have an account?{' '}
        <a href="/login" className="text-[var(--accent)] hover:underline font-bold">Sign in here</a>
      </p>
    </div>
  )
}
