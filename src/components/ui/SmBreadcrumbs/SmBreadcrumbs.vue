<template>
  <ul class="breadcrumbs">
    <sm-breadcrumbs-item
      v-for="(item, index) in props.items"
      :key="generateBreadcrumbKey(index)"
      :text="item.text"
      :route="item.route"
      :show-chevron="index !== props.items.length - 1"
    />
  </ul>
</template>

<script lang="ts" setup>
import SmBreadcrumbsItem from '@/components/ui/SmBreadcrumbs/SmBreadcrumbsItem.vue';

import { IBreadcrumbsProps } from '@/@types/components/ui/breadcrumbs';

import '@/components/ui/SmBreadcrumbs/style.scss';

// [START] Props
const props = defineProps<IBreadcrumbsProps>();
// [END] Props

// [START] Computed
const generateBreadcrumbKey = (index: number): string =>
  `breadcrumb-item-${index}`;
// [END] Computed
</script>
