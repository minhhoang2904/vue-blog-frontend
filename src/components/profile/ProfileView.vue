<template>
  <div class="min-h-screen bg-yellow-100">
    <div class="bg-yellow-200 border-b-4 border-red-600">
      <div class="max-w-5xl mx-auto px-6 py-8">
        <div class="w-full h-32 bg-white border-4 border-red-600 rounded-lg mb-8 flex items-center justify-center">
          <span class="text-gray-400 text-sm font-semibold">Cover Photo</span>
        </div>

        <div class="flex items-end gap-6 mb-8">
          <div class="w-24 h-24 rounded-lg bg-red-600 text-white flex items-center justify-center text-4xl font-bold border-4 border-red-600">
            {{ user?.name?.charAt(0).toUpperCase() || 'U' }}
          </div>
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-gray-900 font-dotgothic16">{{ user?.name }}</h1>
            <p class="text-gray-600 font-semibold">@{{ user?.username }}</p>
          </div>
          <button class="bg-red-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-dotgothic16">
            Edit
          </button>
        </div>

        <div class="grid grid-cols-3 gap-4">
          <div class="bg-white border-2 border-red-600 rounded-lg p-4 text-center">
            <div class="text-2xl font-bold text-red-600 font-dotgothic16">{{ user?.posts?.length || 0 }}</div>
            <div class="text-sm font-semibold text-gray-700">Posts</div>
          </div>
          <div class="bg-white border-2 border-red-600 rounded-lg p-4 text-center">
            <div class="text-2xl font-bold text-red-600 font-dotgothic16">{{ user?.followers || 0 }}</div>
            <div class="text-sm font-semibold text-gray-700">Followers</div>
          </div>
          <div class="bg-white border-2 border-red-600 rounded-lg p-4 text-center">
            <div class="text-2xl font-bold text-red-600 font-dotgothic16">{{ user?.following || 0 }}</div>
            <div class="text-sm font-semibold text-gray-700">Following</div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-5xl mx-auto px-6 py-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-6 font-dotgothic16">Posts</h2>
      <div class="space-y-4">
        <div v-for="post in user?.posts" :key="post.id" class="bg-white border-3 border-red-600 rounded-lg p-4 hover:shadow-md transition-shadow">
          <h3 class="font-bold text-gray-900 mb-2 font-dotgothic16">{{ post.title }}</h3>
          <p class="text-gray-600 text-sm line-clamp-2 mb-3">{{ post.description }}</p>
          <button class="text-red-600 font-semibold text-sm hover:underline">Read More</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from '../../composables/useAuth.js'

const { user } = useAuth()
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
