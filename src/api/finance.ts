/**
 * Financial Service API Client
 * Mock implementation mirroring: POST /finance/income, POST /finance/expenses,
 * GET /finance/summary, GET /finance/budget-variance
 */
import type { Transaction, FinanceSummary, TransactionType, IncomeCategory, ExpenseCategory } from '@/types'
import { mockDelay, mockDelaySuccess } from './_mockDelay'
import { MOCK_TRANSACTIONS, MOCK_BUDGET, addSessionTransaction, sessionTransactions, computeFinanceSummary } from '@/data/finance'

function getAllTransactions(): Transaction[] {
  return [...sessionTransactions, ...MOCK_TRANSACTIONS]
}

export async function listTransactions(period: 'month' | 'year' | 'all' = 'month'): Promise<Transaction[]> {
  await mockDelay()
  const all = getAllTransactions()
  const now = new Date()

  return all.filter(tx => {
    const txDate = new Date(tx.date)
    if (period === 'month') return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear()
    if (period === 'year') return txDate.getFullYear() === now.getFullYear()
    return true
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export interface CreateTransactionPayload {
  type: TransactionType
  category: IncomeCategory | ExpenseCategory
  amount: number   // in kobo
  description?: string
  date?: string
}

export async function createTransaction(payload: CreateTransactionPayload): Promise<Transaction> {
  await mockDelaySuccess()
  const tx: Transaction = {
    id: `txn-${Date.now()}`,
    organizationId: 'org-gcc-001',
    type: payload.type,
    category: payload.category,
    amount: payload.amount,
    description: payload.description,
    date: payload.date ?? new Date().toISOString().slice(0, 10),
    recordedBy: 'user-001',
    createdAt: new Date().toISOString(),
  }
  addSessionTransaction(tx)
  return tx
}

export async function getFinanceSummary(period: 'month' | 'year' | 'all' = 'month'): Promise<FinanceSummary> {
  await mockDelay()
  const all = getAllTransactions()
  const base = computeFinanceSummary(all, period)

  // Build weekly trend (last 8 weeks)
  const weeklyTrend: FinanceSummary['weeklyTrend'] = []
  for (let i = 7; i >= 0; i--) {
    const weekEnd = new Date()
    weekEnd.setDate(weekEnd.getDate() - (i * 7))
    const weekStart = new Date(weekEnd)
    weekStart.setDate(weekEnd.getDate() - 7)

    const label = weekEnd.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
    const weekTxns = all.filter(tx => {
      const d = new Date(tx.date)
      return d >= weekStart && d < weekEnd
    })
    weeklyTrend.push({
      week: label,
      income: weekTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0),
      expenses: weekTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    })
  }

  return {
    ...base,
    budget: MOCK_BUDGET,
    weeklyTrend,
  }
}

export async function getBudgetVariance(): Promise<{
  budgetAmount: number
  actualIncome: number
  actualExpenses: number
  incomeVariance: number
  expenseVariance: number
}> {
  await mockDelay()
  const all = getAllTransactions()
  const summary = computeFinanceSummary(all, 'month')
  return {
    budgetAmount: MOCK_BUDGET.incomeBudget,
    actualIncome: summary.totalIncome,
    actualExpenses: summary.totalExpenses,
    incomeVariance: summary.totalIncome - MOCK_BUDGET.incomeBudget,
    expenseVariance: summary.totalExpenses - MOCK_BUDGET.expenseBudget,
  }
}
