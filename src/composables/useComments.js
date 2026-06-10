import { ref } from 'vue'
import { apiClient } from '../services/api.js'

export function useComments(postId) {
  const comments = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  const fetchComments = async () => {
    if (!postId) return
    isLoading.value = true
    error.value = null
    try {
      const response = await apiClient.comments.list(postId)
      comments.value = response.comments || []
    } catch (err) {
      error.value = err.message || 'Failed to fetch comments'
      comments.value = []
    } finally {
      isLoading.value = false
    }
  }

  const createComment = async (text) => {
    if (!postId) return null
    isLoading.value = true
    error.value = null
    try {
      const newComment = await apiClient.comments.create(postId, { text })
      comments.value.push(newComment)
      return newComment
    } catch (err) {
      error.value = err.message || 'Failed to create comment'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const deleteComment = async (commentId) => {
    if (!postId) return false
    try {
      await apiClient.comments.delete(postId, commentId)
      comments.value = comments.value.filter(c => c.id !== commentId)
      return true
    } catch (err) {
      error.value = err.message || 'Failed to delete comment'
      return false
    }
  }

  return {
    comments,
    isLoading,
    error,
    fetchComments,
    createComment,
    deleteComment,
  }
}
