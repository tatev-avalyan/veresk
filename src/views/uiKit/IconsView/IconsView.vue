<template>
  <div class="icons">
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmIcon</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <sm-icon 
        name="Check" // Название иконки (обязательный)
        size="24" // Размер (Не обязательный. По-умолчанию: 24)
        color="black" // Цвет (Не обязательный. По-умолчанию: 'currentColor')
      />
    `}}</pre>

    <p class="uikit__prop uikit__prop--center">Кликните, чтобы скопировать</p>
    <div class="icons__grid">
      <div
        v-for="(item, i) in items"
        :key="`icon-${i}`"
        class="icons__cell"
        @click="copyCode(item)"
      >
        <sm-icon :name="item" />
        <p class="icons__icon-name">{{ item }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import '@/views/uiKit/IconsView/style.scss'

import { copy } from '@/utils/clipboard'

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const items: string[] = [
  'AlertCircle',
  'AlertTriangle',
  'AppGallery',
  'AppStore',
  'ArrowLeft',
  'Bell',
  'Calendar',
  'Car',
  'Chat',
  'CheckboxCheck',
  'CheckboxEmpty',
  'CheckboxSquare',
  'CheckCircle',
  'Check',
  'ChevronDown',
  'ChevronLeft',
  'ChevronRight',
  'ChevronUp',
  'Circle',
  'Clip',
  'ColdWater',
  'Cross',
  'DoubleCheck',
  'Download',
  'Eye',
  'FilePdf',
  'FileText',
  'Fingerprint',
  'Gas',
  'Gear',
  'GooglePlay',
  'Guest',
  'Heating',
  'Home',
  'HotWater',
  'Key',
  'Lightning',
  'Lock',
  'Loop',
  'Meter',
  'Money',
  'Operator',
  'Plane',
  'Play',
  'Plus',
  'Print',
  'QuestionCircle',
  'Quotes',
  'RadiobuttonEmpty',
  'RadiobuttonFlag',
  'Receipt',
  'RoubleCircle',
  'Rustore',
  'Share',
  'Unlock',
  'UserGroup',
  'User',
  'Veresk',
  'Water',
]

const copyCode = (item: string): void => {
  copy(`<SmIcon 
  name="${item}"
  size="24"
/>`)
}
</script>