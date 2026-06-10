import { ref } from 'vue'
import { apiClient } from '../services/api.js'

export function usePosts() {
  const posts = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const totalPosts = ref(0)
  const postsPerPage = 10

  const fetchPosts = async (page = 1) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await apiClient.posts.list(page, postsPerPage)
      posts.value = response.posts || []
      totalPosts.value = response.total || 0
      currentPage.value = page
    } catch (err) {
      error.value = err.message || 'Failed to fetch posts'
      posts.value = []
    } finally {
      isLoading.value = false
    }
  }

  const getPost = async (id) => {
    isLoading.value = true
    error.value = null
    try {
      return await apiClient.posts.get(id)
    } catch (err) {
      error.value = err.message || 'Failed to fetch post'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const createPost = async (title, description, tags = []) => {
    isLoading.value = true
    error.value = null
    try {
      const newPost = await apiClient.posts.create({ title, description, tags })
      posts.value.unshift(newPost)
      return newPost
    } catch (err) {
      error.value = err.message || 'Failed to create post'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const updatePost = async (id, updates) => {
    isLoading.value = true
    error.value = null
    try {
      const updatedPost = await apiClient.posts.update(id, updates)
      const index = posts.value.findIndex(p => p.id === id)
      if (index !== -1) {
        posts.value[index] = updatedPost
      }
      return updatedPost
    } catch (err) {
      error.value = err.message || 'Failed to update post'
      return null
    } finally {
      isLoading.value = false
    }
  }

  const deletePost = async (id) => {
    isLoading.value = true
    error.value = null
    try {
      await apiClient.posts.delete(id)
      posts.value = posts.value.filter(p => p.id !== id)
      return true
    } catch (err) {
      error.value = err.message || 'Failed to delete post'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const likePost = async (id) => {
    try {
      await apiClient.posts.like(id)
      const post = posts.value.find(p => p.id === id)
      if (post) {
        post.likes = (post.likes || 0) + 1
      }
      return true
    } catch (err) {
      error.value = err.message || 'Failed to like post'
      return false
    }
  }

  return {
    posts,
    isLoading,
    error,
    currentPage,
    totalPosts,
    fetchPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
    likePost,
  }
}
