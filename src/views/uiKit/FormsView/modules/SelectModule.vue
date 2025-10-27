<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Выпадающий список</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/SmSelect</code></p>
    <p class="uikit__prop">Использование:</p>
    <!-- <pre class="uikit__code">{{ `
      <SmInput 
        v-model="model"
        label="Label" // Не обязательный. По-умолчанию: null
        type="text" // 'text' | 'password'. Не обязательный. По-умолчанию: 'text'
        name="name" // Не обязательный. По-умолчанию: null
        required // Не обязательный. По-умолчанию: false
        autocomplete="off" // Не обязательный. По-умолчанию: 'off'
        readonly // Не обязательный. По-умолчанию: false
        step="1" // Не обязательный. По-умолчанию: null
        min="0" // Не обязательный. По-умолчанию: null
        max="100" // Не обязательный. По-умолчанию: null
        placeholder="Name" // Не обязательный. По-умолчанию: ''
        show-cancel // Не обязательный. По-умолчанию: 'text'
        id="input-name" // Не обязательный. По-умолчанию: null
        tab-index="0" // Не обязательный. По-умолчанию: 0
        hint="Hint" // Не обязательный. По-умолчанию: null
        error="Error" // Не обязательный. По-умолчанию: null
        mega="false" // Не обязательный. По-умолчанию: false
      />
    ` }}</pre> -->

    <div class="form-controls">
      <div
        v-for="(item, i) in inputs"
        :key="`select-${i}`"
        class="form-controls__column"
      >
        <h3 class="uikit__subtitle">{{ item.title }}</h3>
        <SmSelect
          v-model="item.model"
          :options="item.options"
          label="Label 1"
          :search="item.search"
          :hint="item.hint"
          :error="item.error"
          :multiselect="item.multiselect"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ISelectProps } from '@/views/uiKit/FormsView/@types'
import { IOption } from '@/components/ui/form/SmSelect/@types'
import '@/views/uiKit/FormsView/style.scss'

import { ref } from 'vue'

import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue'

const options: IOption[] = [
  {
    title: 'Result 1',
    subtitle: 'Subtitle',
    value: 0
  },
  {
    title: 'Result 2',
    value: 1
  },
  {
    title: 'Result 3',
    subtitle: 'Subtitle. Это оченб длинный subtitle. Проверка переполнения',
    value: 2
  },
  {
    title: 'Result 4',
    subtitle: 'Subtitle',
    value: 3
  },
  {
    title: 'Result 5',
    subtitle: 'Subtitle',
    value: 4
  },
  {
    title: 'Result 6 это очень длинный title. Это очень длинный title',
    subtitle: 'Subtitle',
    value: 5
  },
  {
    title: 'Result 7',
    subtitle: 'Subtitle',
    value: 6
  },
]

const inputs = ref<ISelectProps[]>([
  {
    title: 'Простой Select',
    model: '',
    options: options,
    label: 'Label 1',
  },
  {
    title: 'Select с подсказкой',
    model: '',
    options: options,
    label: 'Label 2',
    hint: 'Подсказка'
  },
  {
    title: 'Select с ошибкой',
    model: '',
    options: options,
    label: 'Label 2',
    hint: 'Подсказка',
    error: 'Ошибка'
  },
  {
    title: 'Select с поиском',
    model: '',
    options: options,
    search: true,
    label: 'Поиск',
  },
  {
    title: 'Множественный выбор',
    model: [],
    options: options,
    multiselect: true
  },
  {
    title: 'Множественный выбор с поиском',
    model: [],
    options: options,
    search: true,
    multiselect: true
  }
])
</script>@/components/ui/form/SmSelect/@types