import { ref, computed } from 'vue'
import { apiClient } from '../services/api.js'

export function useAuth() {
  const user = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const isAuthenticated = computed(() => !!user.value)

  const login = async (email, password) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await apiClient.auth.login(email, password)
      user.value = response.user
      localStorage.setItem('user', JSON.stringify(response.user))
      return true
    } catch (err) {
      error.value = err.message || 'Login failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const register = async (email, username, password) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await apiClient.auth.register(email, username, password)
      user.value = response.user
      localStorage.setItem('user', JSON.stringify(response.user))
      return true
    } catch (err) {
      error.value = err.message || 'Registration failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('accessToken')
  }

  const initializeUser = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        user.value = JSON.parse(savedUser)
      } catch (err) {
        localStorage.removeItem('user')
      }
    }
  }

  // Initialize on load
  initializeUser()

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
  }
}
