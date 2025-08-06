<template>
  <div class="text-center py-16">
    <div class="text-9xl font-bold text-gray-300 mb-4">404</div>
    <h1 class="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
    <p class="text-xl text-gray-600 mb-8">The page you are looking for does not exist.</p>
    <RouterLink 
      to="/" 
      class="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
    >
      ← Go Back Home
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
