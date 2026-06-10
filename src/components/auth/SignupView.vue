<template>
  <div class="min-h-screen bg-yellow-100 flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <div class="bg-white border-4 border-red-600 rounded-xl p-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-2 text-center font-dotgothic16">Create Account</h2>
        <p class="text-gray-600 text-center mb-6 text-sm">Join our community</p>

        <div v-if="error" class="bg-red-100 border-2 border-red-600 text-red-800 p-3 rounded-lg mb-6 text-sm text-center font-semibold">
          {{ error }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-bold text-gray-900 mb-2 font-dotgothic16">Username</label>
            <input
              v-model="username"
              type="text"
              placeholder="Choose a username"
              class="w-full bg-yellow-50 border-2 border-red-600 rounded-lg py-2 px-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label class="block text-sm font-bold text-gray-900 mb-2 font-dotgothic16">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full bg-yellow-50 border-2 border-red-600 rounded-lg py-2 px-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label class="block text-sm font-bold text-gray-900 mb-2 font-dotgothic16">Password</label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full bg-yellow-50 border-2 border-red-600 rounded-lg py-2 px-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <button
            :disabled="isLoading"
            @click="handleSignup"
            class="w-full bg-red-600 text-white font-bold py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors font-dotgothic16"
          >
            {{ isLoading ? 'Signing up...' : 'Create Account' }}
          </button>
        </div>

        <p class="text-center text-gray-600 mt-6 text-sm">
          Already have an account?
          <router-link to="/login" class="text-red-600 font-bold hover:underline">
            Sign in
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth.js'

const router = useRouter()
const { register, isLoading, error } = useAuth()

const username = ref('')
const email = ref('')
const password = ref('')

const handleSignup = async () => {
  if (!username.value || !email.value || !password.value) {
    return
  }

  const success = await register(email.value, username.value, password.value)
  if (success) {
    router.push('/')
  }
}
</script>
