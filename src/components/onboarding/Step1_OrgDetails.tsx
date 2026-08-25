import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Building2, Upload, X, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { isValidHex, cn } from '@/lib/utils'

const FONT_OPTIONS = [
  { value: 'Inter', label: 'Inter', preview: 'Modern & clean' },
  { value: 'Roboto', label: 'Roboto', preview: 'Balanced & readable' },
  { value: 'Lato', label: 'Lato', preview: 'Warm & friendly' },
  { value: 'Merriweather', label: 'Merriweather', preview: 'Traditional & dignified' },
  { value: 'Playfair Display', label: 'Playfair Display', preview: 'Elegant & prestigious' },
]

const PRESET_COLORS = [
  '#1A3FAF', '#0D9F6E', '#7C3AED', '#D97706',
  '#D94040', '#0EA5E9', '#4F63D2', '#0A1628',
]

const schema = z.object({
  orgName: z.string().min(2, 'Organization name must be at least 2 characters'),
  address: z.string().min(5, 'Please enter a full address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  country: z.string().min(2, 'Country is required'),
  email: z.string().email('Invalid email'),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Enter a valid hex color'),
  fontFamily: z.enum(['Inter', 'Roboto', 'Lato', 'Merriweather', 'Playfair Display']),
})

type Fields = z.infer<typeof schema>

interface Step1Props {
  email: string
  defaultValues?: Partial<Fields>
  onNext: (data: Fields & { logoDataUrl?: string }) => void
}

export function Step1OrgDetails({ email, defaultValues, onNext }: Step1Props) {
  const [logoPreview, setLogoPreview] = useState<string | undefined>()
  const [colorHex, setColorHex] = useState(defaultValues?.primaryColor ?? '#1A3FAF')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: 'Nigeria',
      primaryColor: '#1A3FAF',
      fontFamily: 'Inter',
      ...defaultValues,
    },
  })

  const selectedFont = watch('fontFamily')
  const selectedColor = watch('primaryColor')

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setLogoPreview(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  const handleColorChange = (hex: string) => {
    setColorHex(hex)
    if (isValidHex(hex)) setValue('primaryColor', hex, { shouldValidate: true })
  }

  const onSubmit = (data: Fields) => {
    onNext({ ...data, logoDataUrl: logoPreview })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[var(--primary-muted)] text-[var(--primary)] flex items-center justify-center flex-shrink-0 shadow-sm border border-[var(--border-subtle)]">
          <Building2 size={22} strokeWidth={1.8} />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Step 1 of 4</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organization Details</h2>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">
            Tell us about your church identity and how you'd like your platform branding to look.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Logo Upload */}
        <div className="p-4 bg-[var(--surface-2)] rounded-2xl border border-[var(--border-subtle)]">
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Church Logo</label>
          <div className="flex items-center gap-4">
            {logoPreview ? (
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[var(--border)] shadow-xs">
                <img src={logoPreview} alt="Logo preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setLogoPreview(undefined)}
                  className="absolute top-1 right-1 w-5 h-5 bg-[var(--danger)] rounded-full flex items-center justify-center cursor-pointer"
                >
                  <X size={11} className="text-white" />
                </button>
              </div>
            ) : (
              <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center bg-white">
                <Upload size={20} className="text-slate-400" />
              </div>
            )}
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-sm font-bold text-[var(--accent)] hover:underline cursor-pointer"
              >
                {logoPreview ? 'Change logo' : 'Upload logo image'}
              </button>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">PNG or JPG up to 2MB</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </div>
        </div>

        <Input
          {...register('orgName')}
          label="Church / Organization Name"
          placeholder="Grace Community Church"
          error={errors.orgName?.message}
          required
        />

        <Input
          {...register('email')}
          label="Organization Email"
          type="email"
          placeholder="admin@yourchurch.org"
          defaultValue={email}
          error={errors.email?.message}
          required
        />

        <Input
          {...register('address')}
          label="Street Address"
          placeholder="12 Bode Thomas Street"
          error={errors.address?.message}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input {...register('city')} label="City" placeholder="Surulere" error={errors.city?.message} required />
          <Input {...register('state')} label="State" placeholder="Lagos" error={errors.state?.message} required />
          <Input {...register('country')} label="Country" placeholder="Nigeria" error={errors.country?.message} required />
        </div>

        {/* Branding Section */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-4">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight">Theme & Styling</h3>

          {/* Color Picker */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Brand Color</label>
            <div className="flex items-center gap-3">
              <div className="flex gap-2 flex-wrap">
                {PRESET_COLORS.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleColorChange(color)}
                    className={cn(
                      'w-7 h-7 rounded-xl transition-all duration-150 cursor-pointer',
                      selectedColor === color && 'ring-2 ring-offset-2 ring-[var(--accent)] scale-110'
                    )}
                    style={{ background: color }}
                    title={color}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 border border-[var(--border)] rounded-xl px-2.5 py-1.5 bg-white">
                <div
                  className="w-5 h-5 rounded-lg flex-shrink-0"
                  style={{ background: isValidHex(colorHex) ? colorHex : '#ccc' }}
                />
                <input
                  value={colorHex}
                  onChange={e => handleColorChange(e.target.value)}
                  className="w-20 text-xs font-mono focus:outline-none text-slate-700 font-bold"
                  placeholder="#1A3FAF"
                  maxLength={7}
                />
              </div>
            </div>
            {errors.primaryColor && <p className="text-xs text-[var(--danger)] mt-1 font-medium">{errors.primaryColor.message}</p>}
          </div>

          {/* Font Family */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Font Family</label>
            <div className="grid grid-cols-1 gap-2">
              {FONT_OPTIONS.map(font => (
                <label
                  key={font.value}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all',
                    selectedFont === font.value
                      ? 'border-[var(--accent)] bg-[var(--accent-muted)] ring-1 ring-[var(--accent-muted)]'
                      : 'border-[var(--border)] hover:border-slate-300 bg-white'
                  )}
                >
                  <input
                    type="radio"
                    value={font.value}
                    {...register('fontFamily')}
                    className="accent-[var(--accent)]"
                  />
                  <div className="flex-1">
                    <span
                      className="text-sm font-bold text-slate-900"
                      style={{ fontFamily: font.value }}
                    >
                      {font.label}
                    </span>
                    <span className="text-xs text-slate-400 ml-2 font-medium">{font.preview}</span>
                  </div>
                  <div
                    className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg text-white text-xs font-bold"
                    style={{ background: selectedColor, fontFamily: font.value }}
                  >
                    Aa
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" fullWidth icon={<ArrowRight size={16} />} iconPosition="right" className="mt-4">
          Save & Continue
        </Button>
      </form>
    </div>
  )
}
