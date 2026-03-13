<!-- src/components/layout/MainHeader.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useMenu } from '@/composables/useMenu'
import { isDark, toggleDark } from '@/composables/useTheme'

const { menuItems, isActive } = useMenu()
const isMobileMenuOpen = ref(false)

defineProps<{
  showLogo?: boolean
  logoText?: string
}>()

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-700 dark:bg-gray-900/80">
    <div class="container mx-auto px-4">
      <div class="flex h-16 items-center justify-between">

        <!-- Логотип -->
        <RouterLink
          v-if="showLogo !== false"
          to="/"
          class="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white"
        >
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
            {{ logoText?.charAt(0) || 'A' }}
          </span>
          <span>{{ logoText || 'AppName' }}</span>
        </RouterLink>

        <!-- Десктопное меню -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="item in menuItems"
            :key="item.to"
            :to="item.to"
            class="px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            :class="[
              isActive(item.to)
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
            ]"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <!-- Правая часть -->
        <div class="flex items-center gap-2">
          <!-- Кнопка переключения темы -->
          <button
            @click="toggleDark()"
            class="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            aria-label="Переключить тему"
          >
            <!-- Иконка солнца (для темной темы) -->
            <svg v-if="isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <!-- Иконка луны (для светлой темы) -->
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <!-- Мобильная кнопка -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Меню"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Мобильное меню -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <nav v-if="isMobileMenuOpen" class="md:hidden pb-4 space-y-1">
          <RouterLink
            v-for="item in menuItems"
            :key="item.to"
            :to="item.to"
            @click="isMobileMenuOpen = false"
            class="block px-3 py-2 rounded-lg text-base font-medium transition-colors"
            :class="[
              isActive(item.to)
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            ]"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </transition>
    </div>
  </header>
</template>
