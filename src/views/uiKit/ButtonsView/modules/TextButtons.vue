<template>
  <h2 class="uikit__title">Текстовые кнопки</h2>
  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/SmTextButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SmTextButton
      :type="primary"
    >
      Текстовая кнопка
    </SmTextButton>
  ` }}</pre>

  <div class="buttons__grid">
    <div
      v-for="(button, i) in buttons"
      :key="`button-${i}`"
      class="buttons__cell"
    >
      <SmTextButton
        :type="button.type"
        :disabled="button.disabled"
      >
        {{ button.name }}
      </SmTextButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ITextButton } from '../types'

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue'

const buttons: ITextButton[] = [
  {
    name: 'Primary',
    type: 'primary',
    disabled: false,
  },
  {
    name: 'Secondary',
    type: 'secondary',
    disabled: false,
  },
  {
    name: 'Success',
    type: 'success',
    disabled: false,
  },
  {
    name: 'error',
    type: 'error',
    disabled: false,
  },
  {
    name: 'Warning',
    type: 'warning',
    disabled: false,
  },
  {
    name: 'Info',
    type: 'info',
    disabled: false,
  },
  {
    name: 'Disabled',
    type: 'primary',
    disabled: true,
  },
]
</script>