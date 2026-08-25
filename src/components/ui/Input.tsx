import { cn } from '@/lib/utils'
import { forwardRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
  rightElement?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>((
  { label, error, hint, leftIcon, rightElement, type, className, id, ...props }, ref
) => {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight"
        >
          {label}
          {props.required && <span className="text-[var(--danger)] ml-0.5"> *</span>}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex-shrink-0 transition-colors group-focus-within:text-[var(--accent)]">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          className={cn(
            'w-full h-11 rounded-[10px] border text-sm text-slate-900 placeholder-slate-400',
            'bg-white transition-all duration-200 font-medium',
            'focus:outline-none focus:ring-2 focus:border-transparent',
            error
              ? 'border-crimson-400 bg-red-50/30 focus:ring-[var(--danger)] focus:ring-opacity-30'
              : 'border-[var(--border)] hover:border-slate-300 focus:ring-[var(--accent)] focus:ring-opacity-30 focus:border-[var(--accent)]',
            leftIcon ? 'pl-10' : 'pl-3.5',
            (isPassword || rightElement) ? 'pr-10' : 'pr-3.5',
            className
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            onClick={() => setShowPassword(v => !v)}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        {!isPassword && rightElement && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-[var(--danger)] flex items-center gap-1.5 font-medium">
          <AlertCircle size={12} className="flex-shrink-0" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  )
})
Input.displayName = 'Input'

// ── Textarea ──────────────────────────────────────────────────
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>((
  { label, error, hint, className, id, ...props }, ref
) => {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">
          {label}
          {props.required && <span className="text-[var(--danger)] ml-0.5"> *</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        className={cn(
          'w-full rounded-[10px] border text-sm text-slate-900 placeholder-slate-400 resize-y',
          'px-3.5 py-3 bg-white transition-all duration-200 min-h-[88px] font-medium',
          'focus:outline-none focus:ring-2 focus:border-transparent',
          error
            ? 'border-crimson-400 bg-red-50/30 focus:ring-[var(--danger)] focus:ring-opacity-30'
            : 'border-[var(--border)] hover:border-slate-300 focus:ring-[var(--accent)] focus:ring-opacity-30 focus:border-[var(--accent)]',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-[var(--danger)] font-medium flex items-center gap-1.5"><AlertCircle size={12} />{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  )
})
Textarea.displayName = 'Textarea'
