import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UserPlus, AlertTriangle } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useCreateMember } from '@/hooks/useMembers'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

const schema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  gender: z.enum(['male', 'female', 'other']),
  phone: z.string().min(10, 'Enter a valid phone number'),
  email: z.string().email('Invalid email').or(z.literal('')),
  address: z.string().min(5, 'Required'),
  city: z.string().min(2, 'Required'),
  state: z.string().min(2, 'Required'),
  occupation: z.string().optional(),
  journeyStage: z.enum(['visitor', 'first_timer', 'new_convert', 'member', 'worker']),
})
type Fields = z.infer<typeof schema>

interface RegisterMemberModalProps {
  onClose: () => void
}

export function RegisterMemberModal({ onClose }: RegisterMemberModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const { mutateAsync: createMember, isPending } = useCreateMember()

  const { register, handleSubmit, formState: { errors } } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: {
      gender: 'male',
      journeyStage: 'visitor',
      state: 'Lagos',
      city: 'Surulere',
    },
  })

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const onSubmit = async (data: Fields) => {
    try {
      const member = await createMember({
        ...data,
        country: 'Nigeria',
        email: data.email || `${data.firstName.toLowerCase()}.${data.lastName.toLowerCase()}@placeholder.com`,
      })
      toast.success(`${member.firstName} ${member.lastName} registered successfully!`)
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to register member')
    }
  }

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={e => e.target === overlayRef.current && onClose()}
        className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[95vh] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {/* Modal header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                <UserPlus size={16} className="text-brand-500" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Register New Member</h2>
                <p className="text-xs text-slate-400">Fill in the details below</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <X size={16} className="text-slate-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto flex-1 px-5 py-5 space-y-4">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <Input {...register('firstName')} label="First Name" placeholder="John" error={errors.firstName?.message} required />
              <Input {...register('lastName')} label="Last Name" placeholder="Doe" error={errors.lastName?.message} required />
            </div>

            {/* Gender & Journey stage */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Gender <span className="text-crimson-500">*</span>
                </label>
                <select
                  {...register('gender')}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Journey Stage <span className="text-crimson-500">*</span>
                </label>
                <select
                  {...register('journeyStage')}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  <option value="visitor">Visitor</option>
                  <option value="first_timer">First Timer</option>
                  <option value="new_convert">New Convert</option>
                  <option value="member">Member</option>
                  <option value="worker">Worker</option>
                </select>
              </div>
            </div>

            <Input
              {...register('phone')}
              label="Phone Number"
              placeholder="+234 800 000 0000"
              error={errors.phone?.message}
              required
            />

            <Input
              {...register('email')}
              label="Email Address"
              type="email"
              placeholder="john.doe@email.com"
              error={errors.email?.message}
              hint="Optional but recommended"
            />

            <Input
              {...register('occupation')}
              label="Occupation"
              placeholder="e.g. Software Engineer"
            />

            <Input
              {...register('address')}
              label="Street Address"
              placeholder="12 Church Road"
              error={errors.address?.message}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input {...register('city')} label="City" placeholder="Surulere" error={errors.city?.message} required />
              <Input {...register('state')} label="State" placeholder="Lagos" error={errors.state?.message} required />
            </div>
          </form>

          {/* Modal footer */}
          <div className="flex gap-3 px-5 py-4 border-t border-slate-100 flex-shrink-0">
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
            <Button
              onClick={handleSubmit(onSubmit)}
              loading={isPending}
              className="flex-1"
              id="btn-confirm-register"
            >
              Register Member
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
