// src/composables/useMenu.ts
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export interface MenuItem {
  label: string
  to: string
  icon?: string
  children?: MenuItem[]
}

export function useMenu() {
  const route = useRoute()

  // Базовое меню — можно расширять или загружать из конфига
  const menuItems = computed<MenuItem[]>(() => [
    { label: 'Главная', to: '/' },
    { label: 'Дашборд', to: '/dashboard' },
    { label: 'Графики', to: '/charts' },
    { label: 'Данные', to: '/data' },
    { label: 'Настройки', to: '/settings' },
  ])

  // Проверка активного пункта
  const isActive = (to: string) => route.path === to || route.path.startsWith(to + '/')

  return {
    menuItems,
    isActive,
  }
}
