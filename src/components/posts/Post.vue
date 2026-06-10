<template>
  <div class="bg-white border-4 border-red-600 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
    <!-- Post Header -->
    <div class="px-6 py-4 border-b-2 border-red-600">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm">
            {{ authorInitial }}
          </div>
          <div>
            <h3 class="font-bold text-gray-900 hover:text-red-600 cursor-pointer transition-colors text-sm">
              {{ post.author }}
            </h3>
            <p class="text-xs text-gray-500">
              {{ formattedDate }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Post Content -->
    <div class="px-6 py-4">
      <h2 class="text-lg font-bold text-gray-900 mb-2 hover:text-red-600 cursor-pointer transition-colors font-dotgothic16">
        {{ post.title }}
      </h2>

      <p class="text-gray-700 text-sm mb-3 line-clamp-2">
        {{ post.description }}
      </p>

      <!-- Post Image -->
      <div v-if="post.image" class="mb-4">
        <img 
          :src="post.image" 
          alt="Post"
          class="w-full h-48 object-cover rounded-lg border-2 border-red-600"
        />
      </div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2 mb-4">
        <span v-for="tag in post.tags" :key="tag" class="text-xs px-3 py-1 bg-yellow-200 text-gray-900 rounded-full border-1 border-red-600 font-semibold">
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- Post Actions -->
    <div class="px-6 py-3 border-t-2 border-red-600 flex items-center justify-between bg-yellow-50">
      <button class="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors">
        Like ({{ likes }})
      </button>
      <button class="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors">
        Comment ({{ post.comments }})
      </button>
      <button class="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors">
        Share
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

const likes = ref(props.post.likes || 0)

const authorInitial = computed(() => {
  return props.post.author?.charAt(0).toUpperCase() || 'U'
})

const formattedDate = computed(() => {
  const date = new Date(props.post.createdAt)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
})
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
