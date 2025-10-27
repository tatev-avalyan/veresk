<template>
  <div class="badges">
    <BadgesModule />
    <br>
    <LabelModule />
  </div>
</template>

<script lang="ts" setup>
import BadgesModule from '@/views/uiKit/BadgesView/modules/BadgesModule.vue'
import LabelModule from '@/views/uiKit/BadgesView/modules/LabelModule.vue'

import '@/views/uiKit/BadgesView/style.scss'
</script>