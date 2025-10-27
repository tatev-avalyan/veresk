<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Переключатель</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/TheSwitcher</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheSwitcher 
          v-model="item.model" // Обязательный
          :show-icon="item.showIcon" // Показывать иконку на переключателе. По-умолчанию: false. Не обязательный.
          :disabled="item.disabled" // Выключенный. По-умолчанию: false. Не обязательный.
          tab-index="0" // По-умолчанию: 0. Не обязательный.
        />
    ` }}</pre>

    <div class="form-controls">
      <div
        v-for="(item, i) in list"
        :key="`checkboxes-${i}`" 
        class="form-controls__column"
      >
        <h3 class="uikit__subtitle">{{ item.name }}</h3>
        <TheSwitcher 
          v-model="item.model"
          :show-icon="item.showIcon"
          :disabled="item.disabled"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ISwitcherProps } from '@/views/uiKit/FormsView/@types'
import '@/views/uiKit/FormsView/style.scss'

import { ref } from 'vue'

import TheSwitcher from '@/components/ui/form/TheSwitcher/TheSwitcher.vue'

const list = ref<ISwitcherProps[]>([
  {
    name: 'Простой',
    model: false,
    showIcon: false,
    disabled: false
  },
  {
    name: 'С иконкой',
    model: false,
    showIcon: true,
    disabled: false
  },
  {
    name: 'Не активный простой',
    model: false,
    showIcon: false,
    disabled: true
  },
  {
    name: 'Не активный c иконкой',
    model: true,
    showIcon: true,
    disabled: true
  },
])
</script>