<template>
  <h3 class="uikit__prop">Управление доступом</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/ManageAccess</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <ManageAccess :list="[
      {
        title: '_Имя_',
        subtitle: '_Ячейка_',
        type: 'Home' | 'Car' | 'Guest',
        transperent: true, // Прозрачная ли карточка
      }
    ]" />
  ` }}</pre>

  <ManageAccess :list="list" />
</template>

<script lang="ts" setup>
import { IManageAccessItem } from '../types'

import ManageAccess from '@/components/ui/cards/ManageAccess/ManageAccess.vue'

const list: IManageAccessItem[] = [
  {
    title: 'Мария дочка',
    type: 'Home'
  },
  {
    title: 'A 177 AA 77',
    type: 'Car'
  },
  {
    title: 'Петр Алексеевич Евтушенков',
    subtitle: '5 июля - 6 июля',
    type: 'Guest'
  },
  {
    title: 'Мария дочка',
    subtitle: 'Название ячейки',
    type: 'Home',
    transperent: true,
  },
]
</script>