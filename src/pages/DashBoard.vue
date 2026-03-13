<!-- src/pages/Dashboard.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'

// Состояние для каждой карточки
const card1Collapsed = ref(false)
const card2Collapsed = ref(false)
const card3Collapsed = ref(true) // По умолчанию свёрнута

// Обработчик события
const handleToggle = (cardName: string, collapsed: boolean) => {
  console.log(`${cardName}: ${collapsed ? 'свёрнут' : 'развёрнут'}`)
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
      Дашборд
    </h1>

    <!-- Карточка 1: Основная -->
    <BaseCard
      title="Статистика продаж"
      subtitle="Данные за последний месяц"
      v-model:collapsed="card1Collapsed"
      @toggle="handleToggle('Статистика', $event)"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 rounded-lg bg-primary-50 dark:bg-primary-900/20">
          <p class="text-sm text-gray-600 dark:text-gray-400">Выручка</p>
          <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">125 000 ₽</p>
        </div>
        <div class="p-4 rounded-lg bg-success-50 dark:bg-success-900/20">
          <p class="text-sm text-gray-600 dark:text-gray-400">Заказы</p>
          <p class="text-2xl font-bold text-success-600 dark:text-success-400">342</p>
        </div>
        <div class="p-4 rounded-lg bg-warning-50 dark:bg-warning-900/20">
          <p class="text-sm text-gray-600 dark:text-gray-400">Конверсия</p>
          <p class="text-2xl font-bold text-warning-600 dark:text-warning-400">3.2%</p>
        </div>
      </div>
    </BaseCard>

    <!-- Карточка 2: С графиком -->
    <BaseCard
      title="Динамика показателей"
      subtitle="График изменения метрик"
      v-model:collapsed="card2Collapsed"
    >
      <div class="h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
        <p class="text-gray-500 dark:text-gray-400">
          📈 Здесь будет график (ECharts)
        </p>
      </div>
    </BaseCard>

    <!-- Карточка 3: С подвалом и действиями -->
    <BaseCard
      title="Последние операции"
      subtitle="История транзакций"
      v-model:collapsed="card3Collapsed"
      :default-collapsed="true"
      show-footer
    >
      <div class="space-y-2">
        <div class="flex justify-between items-center p-3 rounded bg-gray-50 dark:bg-gray-800">
          <span class="text-gray-700 dark:text-gray-300">Оплата заказа #1234</span>
          <span class="text-success-600 dark:text-success-400 font-medium">+5 000 ₽</span>
        </div>
        <div class="flex justify-between items-center p-3 rounded bg-gray-50 dark:bg-gray-800">
          <span class="text-gray-700 dark:text-gray-300">Возврат товара</span>
          <span class="text-danger-600 dark:text-danger-400 font-medium">-1 200 ₽</span>
        </div>
      </div>

      <!-- Подвал с действиями -->
      <template #footer>
        <div class="flex justify-between items-center">
          <button class="px-4 py-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400">
            Показать все
          </button>
          <button class="px-4 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
            Экспорт
          </button>
        </div>
      </template>

      <!-- Дополнительные действия в шапке -->
      <template #header-actions>
        <button class="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
          <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </template>
    </BaseCard>

    <!-- Карточка 4: Только контент (без сворачивания) -->
    <BaseCard
      title="Информация"
      :collapsible="false"
    >
      <p class="text-gray-600 dark:text-gray-400">
        Эта карточка не сворачивается (collapsible=false)
      </p>
    </BaseCard>
  </div>
</template>
