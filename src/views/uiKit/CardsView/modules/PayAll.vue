<template>
  <h3 class="uikit__prop">Оплатить все</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/PayAll</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <PayAll 
      :cols="3" // Количество лицевых счетов на оплату
      status="Ожидают оплаты" // Статус
      :cost="6700" // Сумма к оплате
    />
  ` }}</pre>

  <PayAll 
    :cols="3" 
    status="Ожидают оплаты"
    :cost="6700"
  />
</template>

<script lang="ts" setup>
import PayAll from '@/components/ui/cards/PayAll/PayAll.vue'
</script>