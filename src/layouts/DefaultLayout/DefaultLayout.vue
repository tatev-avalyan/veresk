<template>
  <div
    class="layout layout--default"
    :class="className"
    ref="layout"
  >
    <div class="layout__header">
      <sm-header />
    </div>

    <section class="layout__main">
      <div class="layout__main-wrapper">
        <aside class="layout__sidebar">
          <sm-sidebar />
        </aside>

        <main class="layout__content">
          <slot></slot>
        </main>
      </div>
    </section>

    <div class="layout__up-button-wrap">
      <sm-up-button v-show="showUpButton" />
    </div>

    <div class="layout__footer">
      <sm-footer />
    </div>
    <sm-menu-tab-bar class="layout__tab-bar" />
  </div>
</template>

<script lang="ts" setup>
import { computed, inject } from 'vue';

import { useMeters } from '@/composables/meters';
import { useRoute } from 'vue-router';
import SmHeader from '@/layouts/SmHeader/SmHeader.vue';
import SmFooter from '@/layouts/SmFooter/SmFooter.vue';
import SmSidebar from '@/layouts/SmSidebar/SmSidebar.vue';
import SmMenuTabBar from '@/components/ui/SmMenuTabBar/SmMenuTabBar.vue';
import SmUpButton from '@/components/ui/SmUpButton/SmUpButton.vue';

import '@/layouts/DefaultLayout/style.scss'

const $bus: any = inject('bus');
const $meters = useMeters();
const $route = useRoute();

const className = computed((): string => (
  ($route.meta.pageName) ? `layout--page-${$route.meta.pageName}` : ''
))

const showUpButton = computed((): boolean => {
  if ($route.name === 'RequestDetail') {
    return false
  }

  return true
})

// $accounting
//   .fetchInfo()
//   .then(() => {
//     $bus.emit('accountingInfoIsLoaded')
//   })

$meters
  .fetchList()
  .then(() => {
    $bus.emit('metersIsLoaded')
  })
</script>
