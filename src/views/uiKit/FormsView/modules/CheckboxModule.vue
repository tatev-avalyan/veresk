<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Чекбокс</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/TheCheckbox</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheCheckbox 
        v-model="false" // По-умолчанию: false. Обязательно
        :fill="false" // Флаг в виде квадрата. По-умолчанию: false. Необязательно
        size="small" // Вид: 'small' | 'big'. По-умолчанию: small. Необязательно
        label="Подпись" // По-умолчанию: null. Необязательно
        :tab-index="0" // По-умолчанию: 0. Необязательно
        aria-labelledby="checkbox-name" // Привязка к <label>. По-умолчанию: ''. Необязательно
        :disabled="false" // Отключен. По-умолчанию: false. Необязательно
      />
    ` }}</pre>

    <div class="form-controls">
      <div
        v-for="(item, i) in list"
        :key="`checkboxes-${i}`" 
        class="form-controls__column"
      >
        <h3 class="uikit__subtitle">{{ item.name }}</h3>
        <TheCheckbox 
          v-model="item.model"
          v-model:fill="item.fill"
          :size="item.size"
          :label="item.label"
          :disabled="item.disabled"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ICheckboxProps } from '@/views/uiKit/FormsView/@types'
import '@/views/uiKit/FormsView/style.scss'

import { ref } from 'vue'

import TheCheckbox from '@/components/ui/form/TheCheckbox/TheCheckbox.vue'

const list = ref<ICheckboxProps[]>([
  {
    name: 'Простой Small',
    model: false,
    size: 'small',
    label: 'Label 1'
  },
  {
    name: 'Простой Big',
    model: false,
    size: 'big',
    label: 'Label 2'
  },
  {
    name: 'Без Label',
    model: false,
    size: 'small'
  },
  {
    name: 'Отключенный',
    model: true,
    size: 'small',
    disabled: true,
    label: 'Отключенный'
  },
  {
    name: 'Заполненный',
    model: true,
    size: 'small',
    disabled: false,
    label: 'Выбрать все',
    fill: true
  }
])
</script>