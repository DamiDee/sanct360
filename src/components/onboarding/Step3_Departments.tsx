import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, ArrowRight, ArrowLeft, Plus, X, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PRESET_DEPARTMENTS } from '@/data/org'
import { cn } from '@/lib/utils'

interface Step3Props {
  defaultValues?: string[]
  onNext: (departments: string[]) => void
  onBack: () => void
}

export function Step3Departments({ defaultValues, onNext, onBack }: Step3Props) {
  const [selected, setSelected] = useState<string[]>(
    defaultValues ?? ['Choir', 'Ushering', 'Media', "Children's Church", 'Welfare']
  )
  const [customInput, setCustomInput] = useState('')
  const [customDepts, setCustomDepts] = useState<string[]>([])

  const toggle = (dept: string) => {
    setSelected(prev =>
      prev.includes(dept) ? prev.filter(d => d !== dept) : [...prev, dept]
    )
  }

  const addCustom = () => {
    const trimmed = customInput.trim()
    if (!trimmed || selected.includes(trimmed) || PRESET_DEPARTMENTS.includes(trimmed)) return
    setCustomDepts(prev => [...prev, trimmed])
    setSelected(prev => [...prev, trimmed])
    setCustomInput('')
  }

  const removeCustom = (dept: string) => {
    setCustomDepts(prev => prev.filter(d => d !== dept))
    setSelected(prev => prev.filter(d => d !== dept))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-purple-100">
          <Layers size={22} strokeWidth={1.8} />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Step 3 of 4</span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Departments & Teams</h2>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed font-medium">
            Select the ministry departments operating in your church. Additional departments can be added anytime.
          </p>
        </div>
      </div>

      {/* Preset chip grid */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Common Ministry Teams</p>
        <div className="flex flex-wrap gap-2.5">
          {PRESET_DEPARTMENTS.map(dept => {
            const isSelected = selected.includes(dept)
            return (
              <motion.button
                key={dept}
                type="button"
                onClick={() => toggle(dept)}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all border cursor-pointer select-none',
                  isSelected
                    ? 'bg-[var(--sidebar-bg)] text-white border-[var(--sidebar-bg)] shadow-xs'
                    : 'bg-white text-slate-700 border-[var(--border)] hover:border-slate-300 hover:bg-slate-50'
                )}
              >
                <AnimatePresence>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Check size={14} strokeWidth={2.5} className="text-[var(--accent)]" />
                    </motion.span>
                  )}
                </AnimatePresence>
                {dept}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Custom departments */}
      {customDepts.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Custom Departments</p>
          <div className="flex flex-wrap gap-2">
            {customDepts.map(dept => (
              <div
                key={dept}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-semibold bg-[var(--accent-muted)] text-[var(--accent)] border border-indigo-200"
              >
                {dept}
                <button
                  type="button"
                  onClick={() => removeCustom(dept)}
                  className="text-indigo-400 hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Custom input */}
      <div className="flex gap-2">
        <Input
          value={customInput}
          onChange={e => setCustomInput(e.target.value)}
          placeholder="Add custom department name…"
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addCustom())}
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          onClick={addCustom}
          disabled={!customInput.trim()}
          icon={<Plus size={15} />}
          className="flex-shrink-0"
        >
          Add
        </Button>
      </div>

      {/* Summary indicator */}
      <div className="p-4 bg-[var(--surface-2)] rounded-2xl border border-[var(--border-subtle)] flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-700">Selected Teams</span>
        <span className="font-extrabold text-[var(--primary)] text-sm px-3 py-1 bg-white rounded-full border border-[var(--border-subtle)] shadow-xs">
          {selected.length} {selected.length === 1 ? 'Department' : 'Departments'}
        </span>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onBack} icon={<ArrowLeft size={16} />} size="lg" className="flex-1">
          Back
        </Button>
        <Button
          onClick={() => onNext(selected)}
          disabled={selected.length === 0}
          size="lg"
          className="flex-1"
          icon={<ArrowRight size={16} />}
          iconPosition="right"
        >
          Save & Continue
        </Button>
      </div>
    </div>
  )
}
