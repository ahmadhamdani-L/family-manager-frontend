import { defineStore } from 'pinia'
import axios from 'axios'
import api from '../services/api'

interface User {
  id: string
  name: string
  email: string
  role: string
  family_id: string
  family_position: string
  religion: string
  marital_status: string
}

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isInti: (state) => state.user?.role === 'INTI',
    isExtended: (state) => state.user?.role === 'EXTENDED',
    isAdmin: (state) => state.user?.role === 'INTI', // Admin mapped to INTI
    isEditor: (state) => state.user?.role === 'INTI' || state.user?.role === 'EXTENDED',
    isIslam: (state) => state.user?.religion === 'Islam' || state.user?.religion === 'Muslim',
    isSingle: (state) => state.user?.marital_status === 'Single'
  },

  actions: {
    async login(credentials: any) {
      this.loading = true
      try {
        const response = await api.post('/auth/login', credentials)
        const { token, user } = response.data
        
        this.token = token
        this.user = user
        
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        
        return true
      } catch (error) {
        console.error('Login failed', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async register(userData: any) {
      this.loading = true
      try {
        const response = await api.post('/auth/register', userData)
        const { token, user } = response.data
        
        this.token = token
        this.user = user
        
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        
        return true
      } catch (error) {
        console.error('Registration failed', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})
