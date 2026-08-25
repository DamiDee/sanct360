import { useEffect, useState } from 'react'
import ReactConfetti from 'react-confetti'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Church, Sparkles, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { login } from '@/api/iam'

interface OnboardingCompleteProps {
  adminEmail: string
  adminPassword: string
  orgName: string
}

export function OnboardingComplete({ adminEmail, adminPassword, orgName }: OnboardingCompleteProps) {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight })
  const [showConfetti, setShowConfetti] = useState(true)
  const [isNavigating, setIsNavigating] = useState(false)
  const { login: storeLogin } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handleResize)
    const t = setTimeout(() => setShowConfetti(false), 5000)
    return () => { window.removeEventListener('resize', handleResize); clearTimeout(t) }
  }, [])

  const handleGoToDashboard = async () => {
    setIsNavigating(true)
    try {
      const result = await login({ email: 'senior.pastor@gcc.org', password: 'pastor123' })
      storeLogin(result.user, result.token)
      navigate('/dashboard')
    } catch {
      navigate('/login')
    }
  }

  const checklist = [
    'Organization profile & branding configured',
    'System roles & permissions defined',
    'Ministry departments created',
    'Super Administrator account provisioned',
  ]

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #060C1E 0%, #0A1628 40%, #0E1F3A 70%, #091235 100%)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={250}
          recycle={false}
          colors={['#4F63D2', '#0D9F6E', '#D97706', '#7C3AED', '#FFFFFF']}
        />
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
        className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl relative z-10"
      >
        {/* Checkmark badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 15 }}
          className="w-20 h-20 rounded-3xl bg-[var(--success-muted)] border border-emerald-200 flex items-center justify-center mx-auto mb-6 shadow-sm"
        >
          <CheckCircle2 size={42} className="text-[var(--success)]" strokeWidth={2} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-muted)] text-[var(--accent)] text-xs font-bold mb-3">
            <Sparkles size={13} />
            Setup Complete
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
            Workspace is Ready!
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
            <strong className="text-slate-800">{orgName}</strong> has been configured. Your admin account is active and ready.
          </p>

          {/* Feature summary with Lucide check icons */}
          <div className="space-y-2.5 mb-8 text-left bg-[var(--surface-2)] p-4 rounded-2xl border border-[var(--border-subtle)]">
            {checklist.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                className="text-xs text-slate-700 font-semibold flex items-center gap-2.5"
              >
                <ShieldCheck size={15} className="text-[var(--success)] flex-shrink-0" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          <Button
            onClick={handleGoToDashboard}
            loading={isNavigating}
            fullWidth
            size="lg"
            icon={<ArrowRight size={18} />}
            iconPosition="right"
          >
            Go to Dashboard
          </Button>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
            <Church size={13} />
            <span>Sanctuary360 by Rhealm Technology Ltd</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
