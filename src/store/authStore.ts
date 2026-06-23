import { create } from 'zustand'
import type { User, Role } from '@/types'
import { allUsers } from '@/data/mockData'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  selectRole: (role: Role) => void
  logout: () => void
  init: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (email: string, _password: string) => {
    const user = allUsers.find((u) => u.email === email)
    if (user) {
      set({ user, isAuthenticated: true })
      localStorage.setItem('edumanage_user', JSON.stringify(user))
      return true
    }
    return false
  },
  selectRole: (role: Role) => {
    const user = allUsers.find((u) => u.role === role)
    if (user) {
      set({ user, isAuthenticated: true })
      localStorage.setItem('edumanage_user', JSON.stringify(user))
    }
  },
  logout: () => {
    set({ user: null, isAuthenticated: false })
    localStorage.removeItem('edumanage_user')
  },
  init: () => {
    const stored = localStorage.getItem('edumanage_user')
    if (stored) {
      try {
        const user = JSON.parse(stored) as User
        set({ user, isAuthenticated: true })
      } catch {
        localStorage.removeItem('edumanage_user')
      }
    }
  },
}))
