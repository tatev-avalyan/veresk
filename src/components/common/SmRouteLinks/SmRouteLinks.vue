<template>
  <ul class="route-links">
    <sm-route-link-item
      v-for="(item, index) in props.items"
      :key="generateRouteLinkKey(index)"
      :icon="item.icon"
      :title="item.title"
      :route="item.route"
    />
  </ul>
</template>

<script lang="ts" setup>
import { RouteRecordRaw } from 'vue-router';

import SmRouteLinkItem from '@/components/common/SmRouteLinks/SmRouteLinkItem.vue';

import '@/components/common/SmRouteLinks/style.scss';

// [START] Types and interfaces
interface IRouteLinkItem {
  icon: string;
  title: string;
  route: RouteRecordRaw;
}

interface IProps {
  items: IRouteLinkItem[];
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Computed
const generateRouteLinkKey = (index: number): string => `route-link-${index}`;
// [END] Computed
</script>
