<!-- src/components/ui/BaseCard.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  title?: string
  subtitle?: string
  collapsed?: boolean
  showFooter?: boolean
  collapsible?: boolean
  defaultCollapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  subtitle: '',
  collapsed: false,
  showFooter: false,
  collapsible: true,
  defaultCollapsed: false,
})

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  'toggle': [value: boolean]
}>()

// Локальное состояние сворачивания
const isCollapsed = ref(props.defaultCollapsed || props.collapsed)

// Вычисляемое свойство для синхронизации с prop
const collapsedState = computed({
  get: () => isCollapsed.value,
  set: (value) => {
    isCollapsed.value = value
    emit('update:collapsed', value)
    emit('toggle', value)
  }
})

// Переключатель состояния
const toggleCollapse = () => {
  if (props.collapsible) {
    collapsedState.value = !collapsedState.value
  }
}
</script>

<template>
  <div
    class="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900 overflow-hidden transition-all duration-300"
    :class="{
      'hover:shadow-md': collapsible,
      'cursor-pointer': collapsible
    }"
  >
    <!-- Заголовок -->
    <header
      class="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
      :class="{ 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-750': collapsible }"
      @click="toggleCollapse"
    >
      <div class="flex items-center gap-3 flex-1 min-w-0">
        <!-- Иконка сворачивания -->
        <button
          v-if="collapsible"
          class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-transform duration-200"
          :class="{ 'rotate-180': collapsedState }"
          aria-label="Свернуть/развернуть"
        >
          <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <!-- Заголовок и подзаголовок -->
        <div class="flex-1 min-w-0">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white truncate">
            {{ title }}
          </h3>
          <p v-if="subtitle" class="text-sm text-gray-500 dark:text-gray-400 truncate">
            {{ subtitle }}
          </p>
        </div>
      </div>

      <!-- Слот для дополнительных элементов в шапке -->
      <div class="flex items-center gap-2 ml-4" @click.stop>
        <slot name="header-actions" />
      </div>
    </header>

    <!-- Тело карточки (с анимацией) -->
    <div
      class="overflow-hidden transition-all duration-300 ease-in-out"
      :class="collapsedState ? 'max-h-0 opacity-0' : 'max-h-[2000px] opacity-100'"
    >
      <div class="p-4">
        <slot />
      </div>
    </div>

    <!-- Подвал (опционально) -->
    <footer
      v-if="showFooter"
      class="px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
      :class="{ 'hidden': collapsedState }"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>
