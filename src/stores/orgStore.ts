import { create } from 'zustand'
import type { Organization, BrandingProfile, Department } from '@/types'
import { MOCK_ORGANIZATION } from '@/data/org'

interface OrgState {
  org: Organization | null
  setOrg: (org: Organization) => void
  setBranding: (branding: Partial<BrandingProfile>) => void
  addDepartment: (dept: Department) => void
  removeDepartment: (id: string) => void
}

export const useOrgStore = create<OrgState>((set, get) => ({
  org: MOCK_ORGANIZATION,  // Pre-populated for demo

  setOrg: (org) => set({ org }),

  setBranding: (branding) => {
    const current = get().org
    if (!current) return
    set({
      org: {
        ...current,
        branding: { ...current.branding, ...branding },
      },
    })
  },

  addDepartment: (dept) => {
    const current = get().org
    if (!current) return
    set({
      org: {
        ...current,
        departments: [...current.departments, dept],
      },
    })
  },

  removeDepartment: (id) => {
    const current = get().org
    if (!current) return
    set({
      org: {
        ...current,
        departments: current.departments.filter(d => d.id !== id),
      },
    })
  },
}))
