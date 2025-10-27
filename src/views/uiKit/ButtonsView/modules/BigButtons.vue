<template>
  <h2 class="uikit__title">Большие кнопки не фиксированной ширины</h2>
  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/SmButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SmButton 
      type="primary"
      size="big"
    >
      Кнопка
    </SmButton>
  ` }}</pre>

  <div class="buttons__grid">
    <div
      v-for="(button, i) in buttons"
      :key="`button-${i}`"
      class="buttons__cell"
    >
      <p class="buttons__cell-title">{{ button.name }}</p>

      <!-- minWidth="auto" -->
      <SmButton
        :type="button.type"
        size="big"
        :disabled="button.disabled"
      >
        <sm-icon
          name="Plus"
          size="16"
        />
      </SmButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ISmallButton } from '../types'

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const buttons: ISmallButton[] = [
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