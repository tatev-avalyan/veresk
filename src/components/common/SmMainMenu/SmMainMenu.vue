<template>
  <ul class="main-menu">
    <li
      v-for="(item, i) in menuList"
      :key="`menu-item-${i}`"
      class="main-menu__item"
    >
      <router-link
        class="main-menu__link"
        active-class="main-menu__link--active"
        :to="item.route"
      >
        {{ item.title }}
      </router-link>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import { IMenuItem } from '@/@types/config'

import { computed } from 'vue';
import { useConfig } from '@/composables/config';

import '@/components/common/SmMainMenu/style.scss';

const { getMainMenu } = useConfig();

const menuList = computed((): IMenuItem[] => getMainMenu());
</script>
