import { useState } from 'react'
import { PageWrapper } from '@/components/layout/AppShell'
import { useTransactions, useFinanceSummary, useCreateTransaction } from '@/hooks/useFinance'
import { StatCard } from '@/components/ui/StatCard'
import { BudgetProgressBar } from '@/components/ui/ProgressBar'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/States'
import { PageHeader } from '@/components/ui/PageHeader'
import { formatNaira, formatDate, exportToCsv } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Plus, ArrowUpRight, ArrowDownRight, Wallet, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { IncomeCategory, ExpenseCategory } from '@/types'

const CATEGORY_LABELS: Record<string, string> = {
  tithes: 'Tithes',
  offerings: 'Offerings',
  building_fund: 'Building Fund',
  special_offering: 'Special Offering',
  donations: 'Donations',
  salaries: 'Salaries',
  utilities: 'Utilities',
  welfare: 'Welfare',
  maintenance: 'Maintenance',
  equipment: 'Equipment',
  events: 'Events',
  other: 'Other',
}

export function FinancePage() {
  const [period, setPeriod] = useState<'month' | 'year' | 'all'>('month')
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all')
  const [showLogModal, setShowLogModal] = useState(false)

  const { data: transactions, isLoading: txLoading, error: txError, refetch } = useTransactions(period)
  const { data: summary, isLoading: sumLoading } = useFinanceSummary(period)

  if (txError) return <PageWrapper><ErrorState onRetry={refetch} /></PageWrapper>

  const filteredTx = (transactions ?? []).filter(tx => {
    if (typeFilter === 'all') return true
    return tx.type === typeFilter
  })

  const handleExportCsv = () => {
    if (!transactions?.length) return
    const exportData = transactions.map(t => ({
      ID: t.id,
      Date: t.date,
      Type: t.type.toUpperCase(),
      Category: CATEGORY_LABELS[t.category] ?? t.category,
      'Amount (Naira)': (t.amount / 100).toFixed(2),
      Description: t.description ?? '',
    }))
    exportToCsv(exportData, `sanctuary360-finance-${period}-${new Date().toISOString().slice(0, 10)}.csv`)
    toast.success('Financial report exported to CSV')
  }

  return (
    <PageWrapper>
      <div className="space-y-5">
        <PageHeader
          title="Finance & Accounting"
          subtitle="Track income streams, operational expenses, and budget variance in Naira"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleExportCsv} icon={<Download size={15} />}>
                Export CSV
              </Button>
              <Button onClick={() => setShowLogModal(true)} icon={<Plus size={16} />} id="btn-log-tx">
                Log Transaction
              </Button>
            </div>
          }
        />

        {/* Summary stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          <StatCard
            label="Total Income"
            value={formatNaira(summary?.totalIncome ?? 0)}
            sub={period === 'month' ? 'This month' : period === 'year' ? 'This year' : 'All time'}
            loading={sumLoading}
            variant="brand"
            icon={<ArrowUpRight size={18} />}
          />
          <StatCard
            label="Total Expenses"
            value={formatNaira(summary?.totalExpenses ?? 0)}
            sub={period === 'month' ? 'This month' : period === 'year' ? 'This year' : 'All time'}
            loading={sumLoading}
            icon={<ArrowDownRight size={18} className="text-[var(--danger)]" />}
          />
          <StatCard
            label="Net Balance"
            value={formatNaira(summary?.balance ?? 0)}
            sub={(summary?.balance ?? 0) >= 0 ? 'Surplus' : 'Deficit'}
            loading={sumLoading}
            variant="navy"
            icon={<Wallet size={18} />}
          />
        </div>

        {/* Budget progress bar */}
        {summary?.budget && period === 'month' && (
          <div className="bg-white rounded-2xl border border-[var(--border)] p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-3">Monthly Budget Variance</h3>
            <div className="space-y-4">
              <BudgetProgressBar
                label="Income vs Monthly Target (₦25,000,000)"
                actual={summary.totalIncome}
                budget={summary.budget.incomeBudget}
              />
              <BudgetProgressBar
                label="Expenses vs Monthly Limit (₦20,000,000)"
                actual={summary.totalExpenses}
                budget={summary.budget.expenseBudget}
              />
            </div>
          </div>
        )}

        {/* Breakdown by category */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[var(--border)] p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-3">Income Breakdown</h3>
              <div className="space-y-3">
                {Object.entries(summary.incomeByCategory).map(([cat, amount]) => (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 font-medium">{CATEGORY_LABELS[cat] ?? cat}</span>
                    <span className="text-sm font-bold text-slate-900">{formatNaira(amount)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[var(--border)] p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-3">Expense Breakdown</h3>
              <div className="space-y-3">
                {Object.entries(summary.expensesByCategory).map(([cat, amount]) => (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 font-medium">{CATEGORY_LABELS[cat] ?? cat}</span>
                    <span className="text-sm font-bold text-slate-900">{formatNaira(amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Transactions list */}
        <div className="bg-white rounded-2xl border border-[var(--border)] shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">Transaction History</h3>
            <div className="flex gap-1.5">
              {(['all', 'income', 'expense'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                    typeFilter === t
                      ? 'bg-[var(--sidebar-bg)] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {txLoading && <LoadingState rows={8} />}

          {!txLoading && filteredTx.length === 0 && (
            <EmptyState
              title="No transactions recorded"
              description="Logged financial transactions will appear here."
              compact
            />
          )}

          <div className="divide-y divide-[var(--border-subtle)]">
            {filteredTx.map((tx, i) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors"
                style={{ transition: 'background 0.12s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  tx.type === 'income' ? 'bg-[var(--success-muted)] text-[var(--success)]' : 'bg-[var(--danger-muted)] text-[var(--danger)]'
                }`}>
                  {tx.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {tx.description || CATEGORY_LABELS[tx.category] || tx.category}
                    </p>
                    <Badge variant={tx.type === 'income' ? 'success' : 'danger'} size="xs">
                      {CATEGORY_LABELS[tx.category] ?? tx.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">{formatDate(tx.date)}</p>
                </div>

                <span className={`text-sm font-bold ${
                  tx.type === 'income' ? 'text-[var(--success)]' : 'text-slate-900'
                }`}>
                  {tx.type === 'income' ? '+' : '-'}{formatNaira(tx.amount)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {showLogModal && <LogTransactionModal onClose={() => setShowLogModal(false)} />}
    </PageWrapper>
  )
}

const txSchema = z.object({
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'Category is required'),
  amountNaira: z.coerce.number().min(1, 'Amount must be greater than 0'),
  description: z.string().optional(),
  date: z.string().min(1, 'Date required'),
})
type TxFields = z.infer<typeof txSchema>

function LogTransactionModal({ onClose }: { onClose: () => void }) {
  const { mutateAsync: createTx, isPending } = useCreateTransaction()
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<TxFields>({
    resolver: zodResolver(txSchema),
    defaultValues: {
      type: 'income',
      category: 'tithes',
      date: new Date().toISOString().slice(0, 10),
    },
  })

  const txType = watch('type')

  const categories = txType === 'income' ? [
    { value: 'tithes', label: 'Tithes' },
    { value: 'offerings', label: 'Offerings' },
    { value: 'building_fund', label: 'Building Fund' },
    { value: 'special_offering', label: 'Special Offering' },
    { value: 'donations', label: 'Donations' },
  ] : [
    { value: 'salaries', label: 'Salaries' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'welfare', label: 'Welfare' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'equipment', label: 'Equipment' },
    { value: 'events', label: 'Events' },
    { value: 'other', label: 'Other' },
  ]

  const onSubmit = async (data: TxFields) => {
    try {
      await createTx({
        type: data.type,
        category: data.category as IncomeCategory | ExpenseCategory,
        amount: Math.round(data.amountNaira * 100),
        description: data.description,
        date: data.date,
      })
      toast.success('Transaction logged successfully!')
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to log transaction')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 backdrop z-50 flex items-center justify-center p-4"
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">Log Transaction</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors">
              <X size={16} className="text-slate-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">Type</label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setValue('type', 'income', { shouldValidate: true })}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    txType === 'income' ? 'bg-[var(--success)] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Income (+)
                </button>
                <button
                  type="button"
                  onClick={() => setValue('type', 'expense', { shouldValidate: true })}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    txType === 'expense' ? 'bg-[var(--danger)] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Expense (-)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5 tracking-tight">Category</label>
              <select {...register('category')} className="w-full h-11 px-3.5 rounded-[10px] border border-[var(--border)] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)] font-medium">
                {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>

            <Input
              {...register('amountNaira')}
              type="number"
              label="Amount (₦)"
              placeholder="e.g. 50000"
              error={errors.amountNaira?.message}
              required
            />

            <Input {...register('date')} type="date" label="Date" error={errors.date?.message} required />
            <Input {...register('description')} label="Description (Optional)" placeholder="e.g. Sunday tithes collection" />
          </form>

          <div className="flex gap-3 px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-2)]">
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
            <Button onClick={handleSubmit(onSubmit)} loading={isPending} className="flex-1">Save Transaction</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
