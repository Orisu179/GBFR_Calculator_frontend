<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()
const toggleDark = useToggle(isDark)
</script>

<template>
  <header class="p-4 mb-8 border-b border-[#ddd] dark:border-[#2e303a] flex justify-center items-center relative">
    <nav class="flex gap-4 justify-center">
      <RouterLink
        to="/"
        class="no-underline font-bold py-2 px-4 rounded hover:bg-[#f0f0f0] dark:hover:bg-[#2e303a] dark:text-[#f3f4f6]"
        >Home</RouterLink
      >
      <RouterLink
        to="/about"
        class="no-underline font-bold py-2 px-4 rounded hover:bg-[#f0f0f0] dark:hover:bg-[#2e303a] dark:text-[#f3f4f6]"
        >About</RouterLink
      >
      <RouterLink
        to="/calculator"
        class="no-underline font-bold py-2 px-4 rounded hover:bg-[#f0f0f0] dark:hover:bg-[#2e303a] dark:text-[#f3f4f6]"
        >Calculator</RouterLink
      >
    </nav>
    <button
      @click="toggleDark()"
      class="absolute right-4 font-bold py-2 px-4 rounded hover:bg-[#f0f0f0] dark:hover:bg-[#2e303a] dark:text-[#f3f4f6] transition-colors"
      title="Toggle Dark Mode"
    >
      {{ isDark ? '☀ Light' : '🌙 Dark' }}
    </button>
  </header>
  <main class="grow flex flex-col">
    <RouterView />
  </main>
</template>
