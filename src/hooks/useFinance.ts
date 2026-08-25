import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as financeApi from '@/api/finance'

export const financeKeys = {
  all: ['finance'] as const,
  transactions: (period: string) => [...financeKeys.all, 'transactions', period] as const,
  summary: (period: string) => [...financeKeys.all, 'summary', period] as const,
  variance: () => [...financeKeys.all, 'variance'] as const,
}

export function useTransactions(period: 'month' | 'year' | 'all' = 'month') {
  return useQuery({
    queryKey: financeKeys.transactions(period),
    queryFn: () => financeApi.listTransactions(period),
    staleTime: 30_000,
    retry: 1,
  })
}

export function useFinanceSummary(period: 'month' | 'year' | 'all' = 'month') {
  return useQuery({
    queryKey: financeKeys.summary(period),
    queryFn: () => financeApi.getFinanceSummary(period),
    staleTime: 60_000,
    retry: 1,
  })
}

export function useBudgetVariance() {
  return useQuery({
    queryKey: financeKeys.variance(),
    queryFn: financeApi.getBudgetVariance,
    staleTime: 60_000,
    retry: 1,
  })
}

export function useCreateTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: financeApi.createTransaction,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: financeKeys.all })
    },
  })
}
