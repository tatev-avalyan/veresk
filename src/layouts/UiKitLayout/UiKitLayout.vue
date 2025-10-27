<template>
  <div class="layout layout--ui-kit" ref="layout">
    <TheHeader />

    <main class="ui-kit__main">
      <h1 class="ui-kit__title">{{ title }}</h1>

      <slot></slot>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import '@/layouts/UiKitLayout/style.scss'

import TheHeader from '@/layouts/UiKitLayout/TheHeader.vue'

const $route = useRoute()

const title = computed(() => $route.meta?.title || '')
</script>