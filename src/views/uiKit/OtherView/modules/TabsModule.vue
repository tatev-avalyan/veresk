<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Табы</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmTabs</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmTabs 
        v-model="model"
        :list="[
          {
            title: 'Название таба',
            id: 'tab-id',
            disabled: false
          }
        ]"
        :use-hash="false"
      >
        <template v-slot:default="{ id }">
          Tab content. Active tab id: {\{ id }\}
        </template>
      </SmTabs>
    ` }}</pre>

    <div class="others__content">
      <div
        v-for="(item, i) in tabs"
        :key="`tabs-${i}`"
        class="others__column"
      >
        <h3 class="uikit__subtitle">{{ item.title }}</h3>
        <SmTabs
          v-model="item.model"
          :list="item.list"
          :use-hash="item.useHash"
          :tab-index-start="item.tabIndexStart"
        >
          <template v-slot:default="{ id }">
            <p class="others__slot-content">
              Tab 1: {{ id }}
            </p>
          </template>
        </SmTabs>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ITabs } from '../@types'
import '../style.scss'

import { ref } from 'vue'

import SmTabs from '@/components/ui/SmTabs/SmTabs.vue'

const tabs = ref<ITabs[]>([
  {
    title: 'Без использования хеша в адресе',
    model: null,
    useHash: false,
    tabIndexStart: 0,
    list: [
      {
        title: 'Tab 1',
        id: 'tab-0',
        disabled: false
      },
      {
        title: 'Tab 2',
        id: 'tab-1',
        disabled: false
      },
      {
        title: 'Tab 3',
        id: 'tab-2',
        disabled: false
      },
      {
        title: 'Tab 4',
        id: 'tab-3',
        disabled: true
      },
    ]
  },
  {
    title: 'С хешом в адресе',
    model: null,
    useHash: true,
    tabIndexStart: 4,
    list: [
      {
        title: 'Tab 1',
        id: 'tab-0-hash',
        disabled: false
      },
      {
        title: 'Tab 2',
        id: 'tab-1-hash',
        disabled: false
      },
      {
        title: 'Tab 3',
        id: 'tab-2-hash',
        disabled: false
      },
    ]
  },
])

tabs.value
  .map((item) => {
    item.model = item.list[0].id
  })
</script>