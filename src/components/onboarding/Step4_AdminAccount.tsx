import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Shield, ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const schema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City required'),
  state: z.string().min(2, 'State required'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must include an uppercase letter')
    .regex(/[0-9]/, 'Must include a number'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type Fields = z.infer<typeof schema>

interface PasswordStrength {
  score: number
  label: string
  color: string
}

function getPasswordStrength(pw: string): PasswordStrength {
  if (!pw) return { score: 0, label: '', color: '' }
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++

  const levels: PasswordStrength[] = [
    { score: 1, label: 'Weak', color: '#D94040' },
    { score: 2, label: 'Fair', color: '#D97706' },
    { score: 3, label: 'Good', color: '#4F63D2' },
    { score: 4, label: 'Strong', color: '#0D9F6E' },
  ]
  return levels[score - 1] ?? levels[0]
}

interface Step4Props {
  email: string
  defaultValues?: Partial<Fields>
  onNext: (data: Fields) => void
  onBack: () => void
  isSubmitting?: boolean
}

export function Step4AdminAccount({ email, defaultValues, onNext, onBack, isSubmitting }: Step4Props) {
  const [sameAsOrg, setSameAsOrg] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { email, ...defaultValues },
  })

  const password = watch('password') ?? ''
  const strength = getPasswordStrength(password)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[var(--primary-muted)] text-[var(--primary)] flex items-center justify-center flex-shrink-0 shadow-sm border border-[var(--border-subtle)]">
          <User size={22} strokeWidth={1.8} />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Step 4 of 4</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Admin Account</h2>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">
            Create the primary Super Administrator account that will own and manage this organization.
          </p>
        </div>
      </div>

      {/* Role Badge Card */}
      <div className="flex items-center gap-3 p-4 bg-[var(--surface-2)] border border-[var(--border-subtle)] rounded-2xl">
        <Shield size={18} className="text-[var(--primary)] flex-shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-bold text-slate-900">Role: Super Administrator</p>
          <p className="text-xs text-slate-500 font-medium">Full platform access — primary account credentials</p>
        </div>
        <Badge variant="navy" size="xs">Locked</Badge>
      </div>

      <form onSubmit={handleSubmit(onNext)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            {...register('firstName')}
            label="First Name"
            placeholder="Emmanuel"
            error={errors.firstName?.message}
            required
          />
          <Input
            {...register('lastName')}
            label="Last Name"
            placeholder="Adekoya"
            error={errors.lastName?.message}
            required
          />
        </div>

        <Input
          {...register('email')}
          label="Email Address"
          type="email"
          placeholder="admin@yourchurch.org"
          error={errors.email?.message}
          required
          hint="This will be your primary login email"
        />

        {/* Address */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-700">Home Address</label>
            <label className="flex items-center gap-1.5 text-xs text-[var(--accent)] cursor-pointer font-bold">
              <input
                type="checkbox"
                checked={sameAsOrg}
                onChange={e => setSameAsOrg(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Same as org address
            </label>
          </div>
          <Input
            {...register('address')}
            placeholder="12 Church Road"
            error={errors.address?.message}
            disabled={sameAsOrg}
            className={sameAsOrg ? 'opacity-50' : ''}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input {...register('city')} label="City" placeholder="Surulere" error={errors.city?.message} required />
          <Input {...register('state')} label="State" placeholder="Lagos" error={errors.state?.message} required />
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-4">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight">Security Credentials</h3>
          <div className="space-y-3">
            <Input
              {...register('password')}
              label="Password"
              type="password"
              placeholder="Minimum 8 characters"
              error={errors.password?.message}
              required
            />

            {/* Password strength indicator */}
            {password && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-1.5"
              >
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map(i => (
                    <div
                      key={i}
                      className="flex-1 h-1.5 rounded-full transition-all duration-300"
                      style={{
                        background: i <= strength.score ? strength.color : 'var(--border)'
                      }}
                    />
                  ))}
                </div>
                <p className="text-xs font-bold" style={{ color: strength.color }}>
                  {strength.label} password
                </p>
              </motion.div>
            )}

            <Input
              {...register('confirmPassword')}
              label="Confirm Password"
              type="password"
              placeholder="Repeat password"
              error={errors.confirmPassword?.message}
              required
            />
          </div>
        </div>

        <div className="p-4 bg-[var(--success-muted)] border border-emerald-200 rounded-2xl flex items-start gap-3">
          <CheckCircle2 size={18} className="text-[var(--success)] flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 font-medium leading-relaxed">
            <strong className="text-slate-900">Almost there!</strong> Upon completing setup, your workspace will be fully provisioned with your custom branding.
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onBack} icon={<ArrowLeft size={16} />} size="lg" className="flex-1" type="button">
            Back
          </Button>
          <Button type="submit" loading={isSubmitting} size="lg" className="flex-1" icon={<ArrowRight size={16} />} iconPosition="right">
            Complete Setup
          </Button>
        </div>
      </form>
    </div>
  )
}
