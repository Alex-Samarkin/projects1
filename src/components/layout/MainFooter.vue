<!-- src/components/layout/MainFooter.vue -->
<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface FooterLink {
  label: string
  to?: string
  href?: string
}

defineProps<{
  copyright?: string
  links?: FooterLink[]
}>()

const defaultLinks: FooterLink[] = [
  { label: 'О проекте', to: '/about' },
  { label: 'Документация', href: '#' },
  { label: 'Контакты', to: '/contact' },
]
</script>

<template>
  <footer class="mt-auto border-t border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">

        <div class="text-sm text-gray-500 dark:text-gray-400">
          {{ copyright || `© ${new Date().getFullYear()} AppName. Все права защищены.` }}
        </div>

        <nav class="flex flex-wrap justify-center gap-4 text-sm">
          <template v-for="link in links || defaultLinks" :key="link.label">
            <RouterLink
              v-if="link.to"
              :to="link.to"
              class="text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-300 dark:hover:text-primary-400"
            >
              {{ link.label }}
            </RouterLink>
            <a
              v-else-if="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-300 dark:hover:text-primary-400"
            >
              {{ link.label }}
            </a>
          </template>
        </nav>
      </div>
    </div>
  </footer>
</template>
