// src/composables/useTheme.ts
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'app-theme'

// Реактивная переменная состояния
export const isDark = ref<boolean>(false)

// Инициализация темы при загрузке
export function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEY)
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  // Приоритет: 1) сохранённый выбор, 2) системная настройка, 3) светлая
  isDark.value = stored ? stored === 'dark' : systemDark

  applyTheme(isDark.value)
}

// Применение класса к <html>
export function applyTheme(dark: boolean) {
  if (dark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

// Переключатель темы
export function toggleDark() {
  isDark.value = !isDark.value
  applyTheme(isDark.value)
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
}

// Watcher для автоматического применения при изменении isDark
if (typeof window !== 'undefined') {
  watch(isDark, (newVal) => {
    applyTheme(newVal)
    localStorage.setItem(STORAGE_KEY, newVal ? 'dark' : 'light')
  })
}
