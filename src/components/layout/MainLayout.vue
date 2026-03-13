<!-- src/components/layout/MainLayout.vue -->
<script setup lang="ts">
import MainHeader from './MainHeader.vue'
import MainFooter from './MainFooter.vue'

defineProps<{
  headerProps?: InstanceType<typeof MainHeader>['$props']
  footerProps?: InstanceType<typeof MainFooter>['$props']
}>()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
    <MainHeader v-bind="headerProps" />

    <main class="flex-1 container mx-auto px-4 py-6">
      <slot />
    </main>

    <MainFooter v-bind="footerProps" />
  </div>
</template>
