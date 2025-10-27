<template>
  <sm-button
    type="secondary"
    class="up-button"
    size="auto"
    @click="clickHandler()"
  >
    <sm-icon name="chevronUp"></sm-icon>
  </sm-button>
</template>

<script lang="ts" setup>
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

import '@/components/ui/SmUpButton/style.scss'

const clickHandler = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>
