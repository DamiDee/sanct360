import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OnboardingDraft, OnboardingStepId, BrandingProfile } from '@/types'

interface OnboardingState {
  drafts: Record<string, OnboardingDraft>  // keyed by email
  activeBrandColor: string                  // live preview continuity across steps
  activeFont: string

  // Save a step's data for a given email
  saveStep: (email: string, stepId: OnboardingStepId, data: Record<string, unknown>) => void
  // Resume: returns the draft if found, else null
  resumeDraft: (email: string) => OnboardingDraft | null
  // Advance to next step
  setCurrentStep: (email: string, step: OnboardingDraft['currentStep']) => void
  // Mark onboarding complete
  markComplete: (email: string) => void
  // Clear draft after successful submission
  clearDraft: (email: string) => void
  // Update live brand preview (persists across steps for visual continuity)
  setBrandColor: (color: string) => void
  setFont: (font: string) => void
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      drafts: {},
      activeBrandColor: '#3B82F6',
      activeFont: 'Inter',

      saveStep: (email, stepId, data) => {
        const existing = get().drafts[email]
        const now = new Date().toISOString()
        set(state => ({
          drafts: {
            ...state.drafts,
            [email]: {
              email,
              currentStep: existing?.currentStep ?? 'org_details',
              forms: {
                ...(existing?.forms ?? {}),
                [stepId]: {
                  data,
                  isComplete: true,
                  savedAt: now,
                },
              },
              startedAt: existing?.startedAt ?? now,
              updatedAt: now,
            },
          },
        }))
      },

      resumeDraft: (email) => {
        return get().drafts[email] ?? null
      },

      setCurrentStep: (email, step) => {
        const existing = get().drafts[email]
        if (!existing) return
        set(state => ({
          drafts: {
            ...state.drafts,
            [email]: { ...existing, currentStep: step, updatedAt: new Date().toISOString() },
          },
        }))
      },

      markComplete: (email) => {
        const existing = get().drafts[email]
        if (!existing) return
        set(state => ({
          drafts: {
            ...state.drafts,
            [email]: { ...existing, currentStep: 'complete', updatedAt: new Date().toISOString() },
          },
        }))
      },

      clearDraft: (email) => {
        set(state => {
          const { [email]: _, ...rest } = state.drafts
          return { drafts: rest }
        })
      },

      setBrandColor: (color) => set({ activeBrandColor: color }),
      setFont: (font) => set({ activeFont: font }),
    }),
    {
      name: 'sanctuary360-onboarding',
    }
  )
)

// Derived helper: determine which step to start at based on a draft
export function getResumeStep(draft: OnboardingDraft | null): OnboardingStepId {
  if (!draft) return 'org_details'
  const steps: OnboardingStepId[] = ['org_details', 'roles_permissions', 'departments', 'admin_account']

  for (const step of steps) {
    if (!draft.forms[step]?.isComplete) return step
  }
  return 'admin_account' // all complete, re-review last step
}

export function getBrandingFromDraft(draft: OnboardingDraft | null): Partial<BrandingProfile> | null {
  if (!draft?.forms.org_details?.data) return null
  const d = draft.forms.org_details.data as Record<string, unknown>
  return {
    primaryColor: d.primaryColor as string | undefined,
    fontFamily: d.fontFamily as BrandingProfile['fontFamily'] | undefined,
  }
}
