<template>
  <h3 class="uikit__prop">Список ЛС к оплате</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/PayAll</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <PayIdentList 
      :list="[
        {
          title: '_Название ресурса_',
          ident: '_ЛС_',
          cost: 0,
          date: '20.07.2023',
          address: '_Адрес_',
          organization: '«УК Тихая гавань»'
        }
      ]"
    />
  ` }}</pre>

  <PayIdentList 
    :list="list"
  />

  <AddIdent />
  <AddIdent disabled />
</template>

<script lang="ts" setup>
import PayIdentList from '@/components/ui/cards/PayIdentList/PayIdentList.vue'
import AddIdent from '@/components/common/AddIdent/AddIdent.vue'

const list = [
  {
    title: 'Коммунальные услуги',
    ident: '438 267 275 164',
    cost: 3640.90,
    date: '20.07.2023',
    address: 'Ул. Набережная, 2а, кв. 38',
    organization: '«УК Тихая гавань»'
  },
  {
    title: 'Коммунальные услуги',
    ident: '438 267 275 164',
    cost: 3640.90,
    date: '20.07.2023',
    address: 'Ул. Набережная, 2а, кв. 38',
    organization: '«УК Тихая гавань»'
  }
]
</script>