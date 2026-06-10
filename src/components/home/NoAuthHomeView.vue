<template>
  <div class="min-h-screen bg-yellow-100">
    <!-- Hero Section -->
    <div class="bg-yellow-200 border-b-4 border-red-600 py-12">
      <div class="max-w-5xl mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold text-gray-900 mb-4 font-dotgothic16">Share Your Stories</h1>
        <p class="text-gray-700 text-lg mb-8">Join our community and discover amazing stories</p>
        <div class="flex gap-4 justify-center">
          <router-link
            to="/login"
            class="bg-white text-black border-3 border-red-600 font-bold px-8 py-3 rounded-lg hover:bg-red-600 hover:text-white transition-all font-dotgothic16"
          >
            Sign In
          </router-link>
          <router-link
            to="/signup"
            class="bg-red-600 text-white border-3 border-red-600 font-bold px-8 py-3 rounded-lg hover:bg-white hover:text-red-600 transition-all font-dotgothic16"
          >
            Join Now
          </router-link>
        </div>
      </div>
    </div>

    <!-- Featured Stories -->
    <div class="max-w-5xl mx-auto px-6 py-8">
      <h2 class="text-3xl font-bold text-gray-900 mb-8 font-dotgothic16">Featured Stories</h2>
      <div class="space-y-6">
        <div
          v-for="post in featuredPosts"
          :key="post.id"
          class="bg-white border-4 border-red-600 rounded-lg p-6 hover:shadow-lg transition-shadow"
        >
          <div class="flex items-start gap-4 mb-4">
            <div
              class="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0"
            >
              {{ post.author.charAt(0).toUpperCase() }}
            </div>
            <div>
              <p class="font-bold text-gray-900 text-sm">{{ post.author }}</p>
              <p class="text-xs text-gray-500">Featured</p>
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2 font-dotgothic16">{{ post.title }}</h3>
          <p class="text-gray-700 text-sm mb-4 line-clamp-3">{{ post.excerpt }}</p>
          <div class="flex justify-between items-center">
            <div class="flex gap-6 text-sm font-semibold text-gray-600">
              <span>Likes: {{ post.likes }}</span>
              <span>Comments: {{ post.comments }}</span>
            </div>
            <router-link to="/login" class="text-red-600 font-bold hover:underline text-sm">
              Read More
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const featuredPosts = ref([
  {
    id: 1,
    author: 'Alice',
    title: 'Getting Started with Vue 3',
    excerpt: 'Learn the basics of Vue 3 and build your first interactive application with ease.',
    likes: 234,
    comments: 45
  },
  {
    id: 2,
    author: 'Bob',
    title: 'Web Design Trends 2025',
    excerpt: 'Discover the latest design trends that are shaping modern web applications.',
    likes: 456,
    comments: 89
  },
  {
    id: 3,
    author: 'Charlie',
    title: 'Design Principles Guide',
    excerpt: 'Ten essential design principles that every developer should know.',
    likes: 412,
    comments: 78
  }
]);
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
