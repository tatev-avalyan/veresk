<template>
  <h3 class="uikit__prop">Список квитанций</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/ReceiptsList</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <ReceiptsList 
      :list="[
        {
          month: 'август',
          ident: '438 267 275 164',
          cost: 3640.90,
          year: 2023,
          address: 'Ул. Набережная, 2а, кв. 38',
        }
      ]"
    />
    />
  ` }}</pre>

  <ReceiptsList 
    :list="list"
  />
</template>

<script lang="ts" setup>
import { IListItem } from '@/components/ui/cards/ReceiptsList/types'

import ReceiptsList from '@/components/ui/cards/ReceiptsList/ReceiptsList.vue'

const list: IListItem[] = [
  {
    month: 'август',
    ident: '438 267 275 164',
    cost: 3640.90,
    year: 2023,
    address: 'Ул. Набережная, 2а, кв. 38',
  },
  {
    month: 'сентябрь',
    ident: '438 267 275 164',
    cost: 3640.90,
    year: 2023,
    address: 'Ул. Набережная, 2а, кв. 38',
  },
]
</script>