<template>
  <section class="uikit__module">
    <h2 class="uikit__title">Теги</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmTag</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmTag 
        type="success" // Тип ярлыка: 'success' | 'error' | 'warning' | 'info' | 'neutral'
      >
        Контент
      </SmTag>
    `}}</pre>

    <!-- <p class="uikit__prop uikit__prop--center">Кликните, чтобы скопировать</p> -->
    <div class="badges__grid">
      <div
        v-for="(label, i) in labels"
        :key="`badge-${i}`"
        class="badges__cell"
      >
        <p class="badge__name">{{ label.name }}</p>
        <SmTag :type="label.type">
          <div
            v-if="label.icon"
            class="badge__icon-wrap"
          >
            <sm-icon
              :name="label.icon"
              size="13"
            />
          </div>
          {{ label.title }}
        </SmTag>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ILabel } from '../@types'

import SmTag from '@/components/ui/SmTag/SmTag.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const labels: ILabel[] = [
  {
    name: 'Success',
    type: 'success',
    title: 'Успех',
    icon: 'Check',
  },
  {
    name: 'Warning',
    type: 'warning',
    title: 'Предупреждение',
    icon: 'AlertTriangle',
  },
  {
    name: 'Info',
    type: 'info',
    title: 'Информация',
    icon: 'AlertCircle',
  },
  {
    name: 'error',
    type: 'error',
    title: 'Ошибка',
    icon: 'Cross',
  },
  {
    name: 'Neutral',
    type: 'neutral',
    title: 'Простое сообщение',
  },
]
</script>