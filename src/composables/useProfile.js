import { ref } from 'vue'
import { apiClient } from '../services/api.js'

export function useProfile() {
  const profile = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  const fetchProfile = async (username) => {
    isLoading.value = true
    error.value = null
    try {
      profile.value = await apiClient.users.getProfile(username)
      return profile.value
    } catch (err) {
      error.value = err.message || 'Failed to fetch profile'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const updateProfile = async (updates) => {
    isLoading.value = true
    error.value = null
    try {
      profile.value = await apiClient.users.updateProfile(updates)
      return profile.value
    } catch (err) {
      error.value = err.message || 'Failed to update profile'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const followUser = async (username) => {
    try {
      await apiClient.users.follow(username)
      return true
    } catch (err) {
      error.value = err.message || 'Failed to follow user'
      return false
    }
  }

  const unfollowUser = async (username) => {
    try {
      await apiClient.users.unfollow(username)
      return true
    } catch (err) {
      error.value = err.message || 'Failed to unfollow user'
      return false
    }
  }

  return {
    profile,
    isLoading,
    error,
    fetchProfile,
    updateProfile,
    followUser,
    unfollowUser,
  }
}
