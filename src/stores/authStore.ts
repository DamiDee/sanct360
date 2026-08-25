import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, RoleId } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  role: RoleId | null
  login: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,

      login: (user, token) => set({
        user,
        token,
        isAuthenticated: true,
        role: user.role,
      }),

      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false,
        role: null,
      }),
    }),
    {
      name: 'sanctuary360-auth',
      // Only persist token and basic user info — not sensitive data
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        role: state.role,
      }),
    }
  )
)
