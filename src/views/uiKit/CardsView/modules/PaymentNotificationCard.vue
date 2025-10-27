<template>
  <h3 class="uikit__prop">ЛС ожидающие оплаты</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/PaymentNotificationCard</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <sm-payment-card 
      :cost="14981.08"
      :count="6"
    />
  ` }}</pre>

  <sm-payment-card
    :cost="14981.08"
    :count="6"
  />
</template>

<script lang="ts" setup>
import SmPaymentCard from '@/components/common/SmPaymentCard/SmPaymentCard.vue'
</script>