import api from './api'

interface RegisterPayload {
  email: string
  password: string
  role: 'patient' | 'psychologist'
  first_name: string
  last_name: string
}

interface LoginPayload {
  email: string
  password: string
}

export const authService = {
  async register(payload: RegisterPayload) {
    const { data } = await api.post('/auth/register/', payload)
    localStorage.setItem('token', data.token)
    return data
  },

  async login(payload: LoginPayload) {
    const { data } = await api.post('/auth/login/', payload)
    localStorage.setItem('token', data.token)
    return data
  },

  async me() {
    const { data } = await api.get('/auth/me/')
    return data
  },

  logout() {
    localStorage.removeItem('token')
  },
}