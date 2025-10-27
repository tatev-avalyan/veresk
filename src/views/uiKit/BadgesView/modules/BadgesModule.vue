<template>
  <section class="uikit__module">
    <h2 class="uikit__title">Баджи</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmBadge</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmBadge
        :size="small" // Размер: small | middle | big (По-умолчанию - small. Не обязательный)
        :title="Подсказка" // Подсказка (Не обязательный)
        :value="99+" // Значение (Не обязательный)
      >
      </SmBadge>
    `}}</pre>

    <!-- <p class="uikit__prop uikit__prop--center">Кликните, чтобы скопировать</p> -->
    <div class="badges__grid">
      <div
        v-for="(badge, i) in badges"
        :key="`badge-${i}`"
        class="badges__cell"
      >
        <p class="badge__name">{{ badge.name }}</p>
        <SmBadge
          :size="badge.size"
          :title="badge.title"
          :value="badge.value"
        >
        </SmBadge>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { IBadge } from '../@types'

import SmBadge from '@/components/ui/SmBadge/SmBadge.vue'

const badges: IBadge[] = [
  {
    name: 'Small',
    title: '99+',
    size: 'small',
    value: null
  },
  {
    name: 'Middle',
    title: null,
    size: 'middle',
    value: 1
  },
  {
    name: 'Middle overflow',
    title: null,
    size: 'middle',
    value: 999
  },
  {
    name: 'Big',
    title: '',
    size: 'big',
    value: 123
  },
]
</script>