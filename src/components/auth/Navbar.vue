<template>
  <nav
    class="bg-yellow-300 border-b-4 border-red-600 flex justify-between items-center px-8 py-3 font-dotgothic16"
  >
    <div
      class="text-2xl font-bold cursor-pointer hover:opacity-75 transition-opacity"
      @click="goToHome"
    >
      OnlyBlogs
    </div>

    <div class="flex-1 max-w-sm mx-8">
      <input
        type="text"
        placeholder="Search profiles..."
        class="w-full bg-white border-3 border-red-600 rounded-lg py-2 px-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
      />
    </div>

    <div class="flex items-center gap-3">
      <template v-if="isAuthenticated">
        <button
          @click="goToProfile"
          class="bg-white text-black border-3 border-red-600 rounded-lg py-2 px-4 font-semibold hover:bg-red-600 hover:text-white transition-all"
        >
          Profile
        </button>
        <button
          @click="handleLogout"
          class="bg-red-600 text-white border-3 border-red-600 rounded-lg py-2 px-4 font-semibold hover:bg-white hover:text-red-600 transition-all"
        >
          Logout
        </button>
      </template>
      <template v-else>
        <button
          @click="goToLogin"
          class="bg-white text-black border-3 border-red-600 rounded-lg py-2 px-4 font-semibold hover:bg-red-600 hover:text-white transition-all"
        >
          Login
        </button>
        <button
          @click="goToSignup"
          class="bg-red-600 text-white border-3 border-red-600 rounded-lg py-2 px-4 font-semibold hover:bg-white hover:text-red-600 transition-all"
        >
          Sign Up
        </button>
      </template>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuth } from '../../composables/useAuth.js';

const router = useRouter();
const { user, isAuthenticated, logout } = useAuth();

const goToHome = () => {
  router.push('/');
};

const goToProfile = () => {
  router.push('/profile');
};

const goToLogin = () => {
  router.push('/login');
};

const goToSignup = () => {
  router.push('/signup');
};

const handleLogout = () => {
  logout();
  router.push('/');
};
</script>
