<template>
  <div class="min-h-screen bg-yellow-100">
    <!-- Welcome Section -->
    <div class="bg-yellow-200 border-b-4 border-red-600 py-8">
      <div class="max-w-5xl mx-auto px-6">
        <h1 class="text-4xl font-bold text-gray-900 mb-2 font-dotgothic16">Share Your Stories</h1>
        <p class="text-gray-700 text-lg">Connect with our community</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-5xl mx-auto py-8 px-6">
      <!-- Create Post Section -->
      <div class="bg-white border-4 border-red-600 rounded-xl p-6 mb-8">
        <h2 class="text-xl font-bold text-gray-900 mb-4 font-dotgothic16">New Post</h2>
        <input 
          v-model="newPostTitle"
          type="text" 
          placeholder="Title" 
          class="w-full bg-yellow-50 border-2 border-red-600 rounded-lg px-4 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400 mb-4"
        />
        
        <textarea 
          v-model="newPostDescription"
          placeholder="Your story..." 
          rows="4"
          class="w-full bg-yellow-50 border-2 border-red-600 rounded-lg px-4 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400 resize-none mb-4"
        />
        
        <button 
          @click="handleCreatePost"
          :disabled="isCreatingPost"
          class="bg-red-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors font-dotgothic16"
        >
          {{ isCreatingPost ? 'Posting...' : 'Post' }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="postsLoading" class="text-center text-gray-600 py-8">
        Loading posts...
      </div>

      <!-- Posts Feed -->
      <div v-else-if="posts.length > 0" class="space-y-6">
        <Post 
          v-for="post in posts" 
          :key="post.id" 
          :post="post"
          @postClick="handlePostClick"
          @authorClick="handleAuthorClick"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center text-gray-600 py-8">
        <p>No posts yet. Be the first to share!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Post from '../posts/Post.vue'
import { useAuth } from '../../composables/useAuth.js'
import { usePosts } from '../../composables/usePosts.js'

const router = useRouter()
const { user, isAuthenticated } = useAuth()
const { posts, isLoading: postsLoading, createPost, fetchPosts } = usePosts()

const newPostTitle = ref('')
const newPostDescription = ref('')
const isCreatingPost = ref(false)

onMounted(() => {
  fetchPosts()
})

const handleCreatePost = async () => {
  if (!newPostTitle.value || !newPostDescription.value) {
    alert('Please fill in title and description')
    return
  }

  if (!isAuthenticated.value) {
    router.push('/login')
    return
  }

  isCreatingPost.value = true
  const success = await createPost(newPostTitle.value, newPostDescription.value)
  isCreatingPost.value = false

  if (success) {
    newPostTitle.value = ''
    newPostDescription.value = ''
  }
}

const handlePostClick = (post) => {
  router.push(`/post/${post.id}`)
}

const handleAuthorClick = (author) => {
  router.push(`/profile/${author}`)
}
</script>
