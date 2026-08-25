import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Building2, Mail, Lock, ArrowRight, Sparkles, Users, Calendar, DollarSign } from 'lucide-react'
import { login as apiLogin, DEMO_CREDENTIALS } from '@/api/iam'
import { useAuthStore } from '@/stores/authStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
type LoginFields = z.infer<typeof loginSchema>

function AmbientOrb({ className }: { className?: string }) {
  return (
    <div className={`absolute rounded-full filter blur-3xl opacity-20 animate-pulse-glow pointer-events-none ${className}`} />
  )
}

export function LoginPage() {
  const { login, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
  })

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const onSubmit = async (data: LoginFields) => {
    setIsLoading(true)
    try {
      const result = await apiLogin(data)
      login(result.user, result.token)
      toast.success(`Welcome back, ${result.user.name.split(' ')[0]}!`)
      navigate('/dashboard', { replace: true })
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemo = (email: string, password: string) => {
    setValue('email', email, { shouldValidate: true })
    setValue('password', password, { shouldValidate: true })
    toast.success('Demo credentials loaded')
  }

  const statCards = [
    { icon: <Users size={18} className="text-blue-400" />, label: 'Members', value: '2,400+', bg: 'rgba(59, 130, 246, 0.12)' },
    { icon: <Calendar size={18} className="text-indigo-400" />, label: 'Events Tracked', value: '180+', bg: 'rgba(99, 102, 241, 0.12)' },
    { icon: <DollarSign size={18} className="text-emerald-400" />, label: 'Finance Managed', value: '₦48M+', bg: 'rgba(16, 185, 129, 0.12)' },
  ]

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── Left Panel ──────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-[52%] relative flex-col justify-between p-12 overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #060C1E 0%, #0A1628 40%, #0E1F3A 70%, #091235 100%)' }}
      >
        {/* Ambient orbs */}
        <AmbientOrb className="w-96 h-96 top-[-80px] left-[-80px] bg-indigo-500" />
        <AmbientOrb className="w-80 h-80 bottom-[-40px] right-[-60px] bg-blue-400 animation-delay-2000" />
        <AmbientOrb className="w-64 h-64 top-1/2 left-1/3 bg-violet-500 opacity-10 animate-drift" />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '48px 48px' }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Brand */}
          <div className="flex items-center gap-3 mb-20">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] flex items-center justify-center shadow-lg shadow-indigo-900/50">
              <Building2 size={18} className="text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="text-white font-bold text-base leading-none tracking-tight">Sanctuary360</p>
              <p className="text-white/40 text-xs mt-0.5">Church Management Platform</p>
            </div>
          </div>

          {/* Headline */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4"
            >
              Welcome back
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white font-extrabold leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              The operating system<br />
              for your ministry.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/50 text-sm leading-relaxed max-w-sm"
            >
              Manage people, attendance, finances, and ministry operations from one beautifully connected workspace.
            </motion.p>
          </div>
        </div>

        {/* Bottom feature cards with vector icon badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="relative z-10"
        >
          <div className="grid grid-cols-3 gap-3">
            {statCards.map(stat => (
              <div
                key={stat.label}
                className="rounded-2xl p-4 transition-all duration-200 hover:border-white/20"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: stat.bg }}
                >
                  {stat.icon}
                </div>
                <p className="text-white font-extrabold text-lg leading-none tracking-tight" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {stat.value}
                </p>
                <p className="text-white/40 text-xs mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Right Panel ─────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-white">
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          {/* Mobile brand */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center">
              <Building2 size={16} className="text-white" />
            </div>
            <p className="font-bold text-slate-900">Sanctuary360</p>
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1.5">Sign in to your workspace</h2>
          <p className="text-sm text-slate-500 mb-8 font-medium">
            Don't have an account?{' '}
            <a href="/onboarding" className="text-[var(--accent)] font-semibold hover:underline">
              Set up your ministry
            </a>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              {...register('email')}
              type="email"
              label="Email address"
              placeholder="pastor@church.org"
              error={errors.email?.message}
              leftIcon={<Mail size={16} />}
              autoComplete="email"
              required
            />
            <Input
              {...register('password')}
              type="password"
              label="Password"
              placeholder="Enter your password"
              error={errors.password?.message}
              leftIcon={<Lock size={16} />}
              autoComplete="current-password"
              required
            />

            <Button
              type="submit"
              loading={isLoading}
              fullWidth
              size="lg"
              icon={<ArrowRight size={16} />}
              iconPosition="right"
              className="mt-2"
            >
              Sign In
            </Button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                <Sparkles size={12} className="text-[var(--accent)]" />
                Demo accounts
              </span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>
            <div className="space-y-2">
              {DEMO_CREDENTIALS.map(cred => (
                <motion.button
                  key={cred.role}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => fillDemo(cred.email, cred.password)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--border)] hover:border-[var(--accent-muted)] hover:bg-[var(--accent-muted)] transition-all text-left group cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-800 group-hover:text-[var(--accent)]">{cred.role}</p>
                    <p className="text-xs text-slate-400 mt-0.5 font-medium">{cred.email}</p>
                  </div>
                  <ArrowRight size={14} className="text-slate-300 group-hover:text-[var(--accent)] transition-colors" />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
