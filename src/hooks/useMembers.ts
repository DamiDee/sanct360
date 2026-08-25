import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as membersApi from '@/api/members'
import type { MemberFilter } from '@/types'

export const memberKeys = {
  all: ['members'] as const,
  lists: () => [...memberKeys.all, 'list'] as const,
  list: (filter: MemberFilter) => [...memberKeys.lists(), filter] as const,
  detail: (id: string) => [...memberKeys.all, 'detail', id] as const,
}

export function useMembers(filter: MemberFilter = {}) {
  return useQuery({
    queryKey: memberKeys.list(filter),
    queryFn: () => membersApi.listMembers(filter),
    staleTime: 30_000,
    retry: 1,
  })
}

export function useMember(id: string) {
  return useQuery({
    queryKey: memberKeys.detail(id),
    queryFn: () => membersApi.getMember(id),
    staleTime: 30_000,
    retry: 1,
    enabled: !!id,
  })
}

export function useCreateMember() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: membersApi.createMember,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: memberKeys.lists() })
    },
  })
}

export function useUpdateMember() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Parameters<typeof membersApi.updateMember>[1] }) =>
      membersApi.updateMember(id, updates),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: memberKeys.detail(id) })
      qc.invalidateQueries({ queryKey: memberKeys.lists() })
    },
  })
}

export function useAdvanceMemberJourney() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, toStage, notes }: { id: string; toStage: Parameters<typeof membersApi.advanceMemberJourney>[1]; notes?: string }) =>
      membersApi.advanceMemberJourney(id, toStage, notes),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: memberKeys.detail(id) });
      qc.invalidateQueries({ queryKey: memberKeys.lists() });
    },
  })
}

export function useCheckDuplicate(email?: string, phone?: string) {
  return useQuery({
    queryKey: ['duplicate-check', email, phone],
    queryFn: () => membersApi.checkDuplicate(email, phone),
    enabled: !!(email || phone),
    staleTime: 0,
  })
}
