<template>
  <h2 class="uikit__title">Кнопки Chip</h2>
  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/ChipButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SmButton 
      v-model="value" // Значение состояния (По-умолчанию: false. Обязательный)
      native-type="button" // Нативный тип кнопки: 'submit' || 'button' (По-умолчанию: 'button'. Не обязательный)
      disabled // Неактивная (По-умолчанию: false. Не обязательный)
      title="Подсказка" // Текст подсказки при наведении (Не обязательный)
      tab-index="0" // Порядок при табуляции по элементам (По-умолчанию: 0. Не обязательный)
      aria-label="" // Название кнопки для доступности (Не обязательный)
    >
      Disabled loading // Слот default
    </SmButton>
  ` }}</pre>

  <div class="buttons__grid">
    <div
      v-for="(button, i) in buttons"
      :key="`button-${i}`"
      class="buttons__cell"
    >
      <p class="buttons__cell-title">{{ button.name }}</p>

      <ChipButton
        v-model="button.model"
        :disabled="button.disabled"
      >
        <sm-icon
          v-if="button.model"
          name="Check"
          size="16"
        />
        {{ button.text }}
      </ChipButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IChipButton } from '../types'

import { ref } from 'vue'

import ChipButton from '@/components/ui/buttons/ChipButton/ChipButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const buttons = ref<IChipButton[]>([
  {
    name: 'Неотключенная',
    model: false,
    text: 'Опция',
    disabled: false,
  },
  {
    name: 'Отключенная неактивная',
    model: false,
    text: 'Опция',
    disabled: true,
  },
  {
    name: 'Отключенная активная',
    model: true,
    text: 'Опция',
    disabled: true,
  },
])
</script>