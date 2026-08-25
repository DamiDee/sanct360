import { useQuery } from '@tanstack/react-query'
import * as dashboardApi from '@/api/dashboard'

export const dashboardKeys = {
  all: ['dashboard'] as const,
  summary: () => [...dashboardKeys.all, 'summary'] as const,
  activity: () => [...dashboardKeys.all, 'activity'] as const,
  birthdays: () => [...dashboardKeys.all, 'birthdays'] as const,
}

export function useDashboardSummary() {
  return useQuery({
    queryKey: dashboardKeys.summary(),
    queryFn: dashboardApi.getDashboardSummary,
    staleTime: 60_000,
    retry: 1,
  })
}

export function useActivityFeed() {
  return useQuery({
    queryKey: dashboardKeys.activity(),
    queryFn: dashboardApi.getActivityFeed,
    staleTime: 30_000,
    retry: 1,
    refetchInterval: 60_000, // auto-refresh every 60s
  })
}

export function useBirthdays() {
  return useQuery({
    queryKey: dashboardKeys.birthdays(),
    queryFn: dashboardApi.getBirthdays,
    staleTime: 3_600_000, // 1 hour - birthdays don't change often
    retry: 1,
  })
}
