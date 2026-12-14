<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

function goToCatalog() {
  clearError({ redirect: '/products' })
}
</script>

<template>
  <div class="error-page">
    <p class="code">{{ error.statusCode }}</p>
    <h1>{{ error.statusMessage || 'Страница не найдена' }}</h1>
    <button type="button" @click="goToCatalog">В каталог</button>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: min(720px, calc(100% - 48px));
  margin: 0 auto;
}

.code {
  margin: 0 0 8px;
  color: #635bff;
  font-size: 14px;
  font-weight: 700;
}

h1 {
  margin: 0 0 20px;
  font-size: 32px;
  letter-spacing: -0.03em;
}

button {
  height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: #635bff;
  color: #ffffff;
  font-weight: 600;
}
</style>
