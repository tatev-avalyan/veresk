<template>
  <h3 class="uikit__prop">История пользования доступом</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/HistoryAccess</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <HistoryAccess :list="[
      {
        title: '_Имя_',
        type: 'Home' | 'Car' | 'Guest',
        date: '_Дата_',
        item: '_Ячейка_'
      }
    ]" />
  ` }}</pre>

  <HistoryAccess :list="list" />
</template>

<script lang="ts" setup>
import { IHistoryAccessItem } from '../types'

import HistoryAccess from '@/components/ui/cards/HistoryAccess/HistoryAccess.vue'

const list: IHistoryAccessItem[] = [
  {
    title: 'Мария дочка',
    type: 'Home',
    date: '4 июля, 19:45',
    item: 'Калитка 1'
  },
  {
    title: 'A 177 AA 77',
    type: 'Car',
    date: '4 июля, 19:46',
    item: 'Гараж'
  },
  {
    title: 'Петр Алексеевич Евтушенков',
    type: 'Guest',
    date: '4 июля, 20:00',
    item: 'Черный вход'
  },
]
</script>