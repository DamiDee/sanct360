import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as attendanceApi from '@/api/attendance'

export const attendanceKeys = {
  all: ['attendance'] as const,
  events: () => [...attendanceKeys.all, 'events'] as const,
  upcomingEvents: () => [...attendanceKeys.all, 'upcoming'] as const,
  summary: () => [...attendanceKeys.all, 'summary'] as const,
  forEvent: (eventId: string) => [...attendanceKeys.all, 'event', eventId] as const,
}

export function useEvents() {
  return useQuery({
    queryKey: attendanceKeys.events(),
    queryFn: attendanceApi.listEvents,
    staleTime: 30_000,
    retry: 1,
  })
}

export function useUpcomingEvents(limit = 5) {
  return useQuery({
    queryKey: [...attendanceKeys.upcomingEvents(), limit],
    queryFn: () => attendanceApi.getUpcomingEvents(limit),
    staleTime: 30_000,
    retry: 1,
  })
}

export function useAttendanceSummary() {
  return useQuery({
    queryKey: attendanceKeys.summary(),
    queryFn: attendanceApi.getAttendanceSummary,
    staleTime: 60_000,
    retry: 1,
  })
}

export function useAttendanceForEvent(eventId: string) {
  return useQuery({
    queryKey: attendanceKeys.forEvent(eventId),
    queryFn: () => attendanceApi.getAttendanceForEvent(eventId),
    staleTime: 30_000,
    enabled: !!eventId,
  })
}

export function useCreateEvent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: attendanceApi.createEvent,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attendanceKeys.events() })
      qc.invalidateQueries({ queryKey: attendanceKeys.upcomingEvents() })
    },
  })
}

export function useRecordBulkAttendance() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: attendanceApi.recordBulkAttendance,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attendanceKeys.summary() })
    },
  })
}

export function useCheckInMember() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ eventId, memberId, date }: { eventId: string; memberId: string; date: string }) =>
      attendanceApi.checkInMember(eventId, memberId, date),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attendanceKeys.summary() })
    },
  })
}
