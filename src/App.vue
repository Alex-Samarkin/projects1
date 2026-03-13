<script setup lang="ts">
import { RouterView } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
</script>

<template>
  <MainLayout
    :header-props="{
      showLogo: true,
      logoText: 'MyAnalytics'
    }"
    :footer-props="{
      copyright: '© 2024 MyAnalytics. Все права защищены.'
    }"
  >
    <RouterView />
  </MainLayout>
</template>
