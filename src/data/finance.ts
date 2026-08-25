import type { Transaction, Budget } from '@/types'

// All amounts in kobo (1 Naira = 100 kobo)
// Grace Community Church - 3 months of financial data (June, July, August 2025)

export const MOCK_BUDGET: Budget = {
  organizationId: 'org-gcc-001',
  period: '2025-08',
  targetAmount: 30_000_000_00,   // ₦30,000,000 monthly budget
  incomeBudget: 25_000_000_00,
  expenseBudget: 20_000_000_00,
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  // ─── AUGUST 2025 ──────────────────────────────────────────────────────────
  // Income
  { id: 'txn-001', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_850_000_00, description: 'Sunday 3 Aug tithes', date: '2025-08-03', recordedBy: 'mem-045', createdAt: '2025-08-03T12:00:00Z' },
  { id: 'txn-002', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_240_000_00, description: 'Sunday 3 Aug offering', date: '2025-08-03', recordedBy: 'mem-045', createdAt: '2025-08-03T12:00:00Z' },
  { id: 'txn-003', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 4_120_000_00, description: 'Sunday 10 Aug tithes', date: '2025-08-10', recordedBy: 'mem-045', createdAt: '2025-08-10T12:00:00Z' },
  { id: 'txn-004', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_560_000_00, description: 'Sunday 10 Aug offering', date: '2025-08-10', recordedBy: 'mem-045', createdAt: '2025-08-10T12:00:00Z' },
  { id: 'txn-005', organizationId: 'org-gcc-001', type: 'income', category: 'building_fund', amount: 2_200_000_00, description: 'Building fund collection Aug 10', date: '2025-08-10', recordedBy: 'mem-045', createdAt: '2025-08-10T12:00:00Z' },
  { id: 'txn-006', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_780_000_00, description: 'Sunday 17 Aug tithes', date: '2025-08-17', recordedBy: 'mem-045', createdAt: '2025-08-17T12:00:00Z' },
  { id: 'txn-007', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_380_000_00, description: 'Sunday 17 Aug offering', date: '2025-08-17', recordedBy: 'mem-045', createdAt: '2025-08-17T12:00:00Z' },
  // Expenses
  { id: 'txn-008', organizationId: 'org-gcc-001', type: 'expense', category: 'salaries', amount: 5_500_000_00, description: 'Staff salaries - August', date: '2025-08-01', recordedBy: 'mem-044', createdAt: '2025-08-01T09:00:00Z' },
  { id: 'txn-009', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 380_000_00, description: 'EKEDC electricity bill Aug', date: '2025-08-05', recordedBy: 'mem-044', createdAt: '2025-08-05T09:00:00Z' },
  { id: 'txn-010', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 95_000_00, description: 'Water board bill Aug', date: '2025-08-05', recordedBy: 'mem-044', createdAt: '2025-08-05T09:00:00Z' },
  { id: 'txn-011', organizationId: 'org-gcc-001', type: 'expense', category: 'welfare', amount: 450_000_00, description: 'Member welfare support - Aug', date: '2025-08-12', recordedBy: 'mem-044', createdAt: '2025-08-12T09:00:00Z' },
  { id: 'txn-012', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 120_000_00, description: 'Generator fuel - August', date: '2025-08-15', recordedBy: 'mem-044', createdAt: '2025-08-15T09:00:00Z' },

  // ─── JULY 2025 ────────────────────────────────────────────────────────────
  // Income
  { id: 'txn-013', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_920_000_00, description: 'Sunday 6 Jul tithes', date: '2025-07-06', recordedBy: 'mem-045', createdAt: '2025-07-06T12:00:00Z' },
  { id: 'txn-014', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_180_000_00, description: 'Sunday 6 Jul offering', date: '2025-07-06', recordedBy: 'mem-045', createdAt: '2025-07-06T12:00:00Z' },
  { id: 'txn-015', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 4_340_000_00, description: 'Sunday 13 Jul tithes', date: '2025-07-13', recordedBy: 'mem-045', createdAt: '2025-07-13T12:00:00Z' },
  { id: 'txn-016', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_420_000_00, description: 'Sunday 13 Jul offering', date: '2025-07-13', recordedBy: 'mem-045', createdAt: '2025-07-13T12:00:00Z' },
  { id: 'txn-017', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_670_000_00, description: 'Sunday 20 Jul tithes', date: '2025-07-20', recordedBy: 'mem-045', createdAt: '2025-07-20T12:00:00Z' },
  { id: 'txn-018', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_290_000_00, description: 'Sunday 20 Jul offering', date: '2025-07-20', recordedBy: 'mem-045', createdAt: '2025-07-20T12:00:00Z' },
  { id: 'txn-019', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 4_010_000_00, description: 'Sunday 27 Jul tithes', date: '2025-07-27', recordedBy: 'mem-045', createdAt: '2025-07-27T12:00:00Z' },
  { id: 'txn-020', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_350_000_00, description: 'Sunday 27 Jul offering', date: '2025-07-27', recordedBy: 'mem-045', createdAt: '2025-07-27T12:00:00Z' },
  { id: 'txn-021', organizationId: 'org-gcc-001', type: 'income', category: 'building_fund', amount: 3_500_000_00, description: 'Building fund July special', date: '2025-07-27', recordedBy: 'mem-045', createdAt: '2025-07-27T12:00:00Z' },
  // Expenses
  { id: 'txn-022', organizationId: 'org-gcc-001', type: 'expense', category: 'salaries', amount: 5_500_000_00, description: 'Staff salaries - July', date: '2025-07-01', recordedBy: 'mem-044', createdAt: '2025-07-01T09:00:00Z' },
  { id: 'txn-023', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 360_000_00, description: 'EKEDC electricity bill Jul', date: '2025-07-05', recordedBy: 'mem-044', createdAt: '2025-07-05T09:00:00Z' },
  { id: 'txn-024', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 95_000_00, description: 'Water board bill Jul', date: '2025-07-05', recordedBy: 'mem-044', createdAt: '2025-07-05T09:00:00Z' },
  { id: 'txn-025', organizationId: 'org-gcc-001', type: 'expense', category: 'welfare', amount: 620_000_00, description: 'Member welfare support - Jul', date: '2025-07-14', recordedBy: 'mem-044', createdAt: '2025-07-14T09:00:00Z' },
  { id: 'txn-026', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 140_000_00, description: 'Generator fuel - July', date: '2025-07-18', recordedBy: 'mem-044', createdAt: '2025-07-18T09:00:00Z' },

  // ─── JUNE 2025 ────────────────────────────────────────────────────────────
  // Income
  { id: 'txn-027', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_540_000_00, description: 'Sunday 1 Jun tithes', date: '2025-06-01', recordedBy: 'mem-045', createdAt: '2025-06-01T12:00:00Z' },
  { id: 'txn-028', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_120_000_00, description: 'Sunday 1 Jun offering', date: '2025-06-01', recordedBy: 'mem-045', createdAt: '2025-06-01T12:00:00Z' },
  { id: 'txn-029', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_890_000_00, description: 'Sunday 8 Jun tithes', date: '2025-06-08', recordedBy: 'mem-045', createdAt: '2025-06-08T12:00:00Z' },
  { id: 'txn-030', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_260_000_00, description: 'Sunday 8 Jun offering', date: '2025-06-08', recordedBy: 'mem-045', createdAt: '2025-06-08T12:00:00Z' },
  { id: 'txn-031', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_720_000_00, description: 'Sunday 15 Jun tithes', date: '2025-06-15', recordedBy: 'mem-045', createdAt: '2025-06-15T12:00:00Z' },
  { id: 'txn-032', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_190_000_00, description: 'Sunday 15 Jun offering', date: '2025-06-15', recordedBy: 'mem-045', createdAt: '2025-06-15T12:00:00Z' },
  { id: 'txn-033', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_480_000_00, description: 'Sunday 22 Jun tithes', date: '2025-06-22', recordedBy: 'mem-045', createdAt: '2025-06-22T12:00:00Z' },
  { id: 'txn-034', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_100_000_00, description: 'Sunday 22 Jun offering', date: '2025-06-22', recordedBy: 'mem-045', createdAt: '2025-06-22T12:00:00Z' },
  { id: 'txn-035', organizationId: 'org-gcc-001', type: 'income', category: 'building_fund', amount: 1_800_000_00, description: 'Building fund June', date: '2025-06-29', recordedBy: 'mem-045', createdAt: '2025-06-29T12:00:00Z' },
  { id: 'txn-036', organizationId: 'org-gcc-001', type: 'income', category: 'tithes', amount: 3_650_000_00, description: 'Sunday 29 Jun tithes', date: '2025-06-29', recordedBy: 'mem-045', createdAt: '2025-06-29T12:00:00Z' },
  { id: 'txn-037', organizationId: 'org-gcc-001', type: 'income', category: 'offerings', amount: 1_210_000_00, description: 'Sunday 29 Jun offering', date: '2025-06-29', recordedBy: 'mem-045', createdAt: '2025-06-29T12:00:00Z' },
  // Expenses
  { id: 'txn-038', organizationId: 'org-gcc-001', type: 'expense', category: 'salaries', amount: 5_500_000_00, description: 'Staff salaries - June', date: '2025-06-01', recordedBy: 'mem-044', createdAt: '2025-06-01T09:00:00Z' },
  { id: 'txn-039', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 340_000_00, description: 'EKEDC electricity bill Jun', date: '2025-06-05', recordedBy: 'mem-044', createdAt: '2025-06-05T09:00:00Z' },
  { id: 'txn-040', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 90_000_00, description: 'Water board bill Jun', date: '2025-06-05', recordedBy: 'mem-044', createdAt: '2025-06-05T09:00:00Z' },
  { id: 'txn-041', organizationId: 'org-gcc-001', type: 'expense', category: 'welfare', amount: 380_000_00, description: 'Member welfare support - Jun', date: '2025-06-12', recordedBy: 'mem-044', createdAt: '2025-06-12T09:00:00Z' },
  { id: 'txn-042', organizationId: 'org-gcc-001', type: 'expense', category: 'utilities', amount: 110_000_00, description: 'Generator fuel - June', date: '2025-06-16', recordedBy: 'mem-044', createdAt: '2025-06-16T09:00:00Z' },
]

// In-memory store for new transactions
export let sessionTransactions: Transaction[] = []

export function addSessionTransaction(tx: Transaction): void {
  sessionTransactions = [tx, ...sessionTransactions]
}

// Helper: compute finance summary from transactions
export function computeFinanceSummary(transactions: Transaction[], period: 'month' | 'year' | 'all' = 'month') {
  const now = new Date()
  const filtered = transactions.filter(tx => {
    const txDate = new Date(tx.date)
    if (period === 'month') return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear()
    if (period === 'year') return txDate.getFullYear() === now.getFullYear()
    return true
  })

  const income = filtered.filter(t => t.type === 'income')
  const expenses = filtered.filter(t => t.type === 'expense')

  const totalIncome = income.reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0)

  const incomeByCategory = {
    tithes: income.filter(t => t.category === 'tithes').reduce((s, t) => s + t.amount, 0),
    offerings: income.filter(t => t.category === 'offerings').reduce((s, t) => s + t.amount, 0),
    building_fund: income.filter(t => t.category === 'building_fund').reduce((s, t) => s + t.amount, 0),
  }
  const expensesByCategory = {
    salaries: expenses.filter(t => t.category === 'salaries').reduce((s, t) => s + t.amount, 0),
    utilities: expenses.filter(t => t.category === 'utilities').reduce((s, t) => s + t.amount, 0),
    welfare: expenses.filter(t => t.category === 'welfare').reduce((s, t) => s + t.amount, 0),
  }

  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    budget: MOCK_BUDGET,
    incomeByCategory,
    expensesByCategory,
  }
}
