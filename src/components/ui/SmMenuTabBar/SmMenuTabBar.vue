<template>
  <section
    class="menu-tab-bar"
    :class="classList"
  >
    <ul class="menu-tab-bar__list">
      <li
        v-for="(item, i) in menuList"
        :key="`menu-item-${i}`"
        class="menu-tab-bar__item"
      >
        <router-link
          :to="item.route"
          class="menu-tab-bar__link"
          active-class="menu-tab-bar__link--active"
        >
          <div class="menu-tab-bar__icon">
            <sm-icon :name="getIconName(item)" />
          </div>
          {{ item.title }}
        </router-link>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import { IMenuItem } from '@/@types/config'
import { useConfig } from '@/composables/config'

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

import '@/components/ui/SmMenuTabBar/style.scss'

// Composables
const { getMainMenu } = useConfig()

// Data
const menuList = getMainMenu()

// Computed
const classList = (() => {
  return [
    { 'menu-tab-bar--scrollable': menuList.length > 4 }
  ]
})

// Methods
const getIconName = (item: IMenuItem) => {
  switch (item.route) {
    case 'Home':
      return 'calendar'
    // case 'Access':
    //   return 'lock'
    case 'Payment':
      return 'money'
    case 'Requests':
      return 'chat'
    case 'Meters':
      return 'meter'
    case 'Services':
      return 'userGroup'
    default:
      return 'circle'
  }
}
</script>