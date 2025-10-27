<template>
  <h3 class="uikit__prop">Открыть/запрыть</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/AccessList</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <AccessList :list="[
      {
        title: '_Название_',
        entrance: '_Ячейка_',
        open: true // Состояние    
      }
    ]" />
  ` }}</pre>

  <AccessList :list="list" />
</template>

<script lang="ts" setup>
import { IAccessItem } from '../types'

import AccessList from '@/components/ui/cards/AccessList/AccessList.vue'

const list: IAccessItem[] = [
  {
    title: 'Домофон',
    entrance: 'Северный вход',
    open: true
  },
  {
    title: 'Домофон',
    entrance: 'Черный вход',
    open: false
  },
]
</script>