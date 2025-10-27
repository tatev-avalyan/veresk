<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Поле ввода</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/SmInput</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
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
    ` }}</pre>

    <div class="form-controls">
      <div
        v-for="(item, i) in inputs"
        :key="`input-${i}`"
        class="form-controls__column"
      >
        <h3 class="uikit__subtitle">{{ item.title }}</h3>
        <SmInput
          v-model="item.model"
          :label="item.label"
          :show-cancel="item.showCancel"
          :hint="item.hint"
          :error="item.error"
          :mega="item.mega"
          :type="item.type"
          :autocomplete="item.autocomplete"
          :search="item.search"
          :placeholder="item.placeholder"
          :search-results="item.searchResults"
          :show-results-by-input="item.showResultsByInput"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { IInputProps, ISearchListItem } from '@/views/uiKit/FormsView/@types'
import '@/views/uiKit/FormsView/style.scss'

import { ref } from 'vue'

import SmInput from '@/components/ui/form/SmInput/SmInput.vue'

const searchList: ISearchListItem[] = [
  {
    title: 'Result 1',
    subtitle: 'Subtitle',
    value: 0
  },
  {
    title: 'Result 2',
    subtitle: 'Subtitle',
    value: 1
  },
  {
    title: 'Result 3',
    subtitle: 'Subtitle',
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
    title: 'Result 6',
    subtitle: 'Subtitle',
    value: 5
  },
  {
    title: 'Result 7',
    subtitle: 'Subtitle',
    value: 6
  },
]

const inputs = ref<IInputProps[]>([
  {
    title: 'Простой Input',
    model: '',
    label: 'Label 1',
    showCancel: false
  },
  {
    title: 'Input с подсказкой',
    model: '',
    label: 'Label 2',
    showCancel: true,
    hint: 'Подсказка'
  },
  {
    title: 'Input с ошибкой',
    model: '',
    label: 'Label 2',
    showCancel: true,
    hint: 'Подсказка',
    error: 'Ошибка'
  },
  {
    title: 'Input Mega',
    model: '',
    label: 'Телефон',
    showCancel: false,
    hint: 'Лицевой счет вы сможете подключить после регистрации по номеру телефона',
    type: 'phone',
    autocomplete: 'phone',
    mega: true
  },
  {
    title: 'Input с поиском',
    model: '',
    search: true,
    label: 'Поиск',
    searchResults: searchList,
  },
])
</script>