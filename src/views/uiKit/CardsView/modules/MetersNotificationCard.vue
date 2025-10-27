<template>
  <h3 class="uikit__prop">ПУ ожидающие передачи показаний</h3>
  <p class="uikit__prop">Расположение: <code>@/components/home/SmMetersCard</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SmMetersCard 
      :count="2"
    />
  ` }}</pre>

  <SmMetersCard :count="2" />
</template>

<script lang="ts" setup>
import SmMetersCard from '@/components/common/SmMetersCard/SmMetersCard.vue'
</script>