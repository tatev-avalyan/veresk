<template>
  <div
    class="layout layout--tech-support"
    :class="className"
    ref="layout"
  >
    <div class="layout__header">
      <sm-header />
    </div>

    <section class="layout__main">
      <main class="layout__main-wrapper">
        <!-- <main class="layout__content"> -->
        <slot></slot>
        <!-- </main> -->
      </main>
    </section>

    <sm-menu-tab-bar class="layout__tab-bar" />
  </div>
</template>

<script
  lang="ts"
  setup
>
import { computed, inject } from 'vue';
import { useRoute } from 'vue-router';

import { useAccounting } from '@/composables/accounting';
import { useMeters } from '@/composables/meters';

import SmHeader from '@/layouts/SmHeader/SmHeader.vue'
import SmMenuTabBar from '@/components/ui/SmMenuTabBar/SmMenuTabBar.vue'

import '@/layouts/TechSupportLayout/style.scss'

const $bus: any = inject('bus')
const $accounting = useAccounting()
const $meters = useMeters()
const $route = useRoute()

const className = computed((): string => (
  ($route.meta.pageName) ? `layout--page-${$route.meta.pageName}` : ''
))

$accounting
  .fetchInfo()
  .then(() => {
    $bus.emit('accountingInfoIsLoaded')
  })

$meters
  .fetchList()
  .then(() => {
    $bus.emit('metersIsLoaded')
  })
</script>
