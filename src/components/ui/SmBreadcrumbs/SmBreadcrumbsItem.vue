<template>
  <li class="breadcrumbs__item">
    <router-link
      v-if="props.route"
      :to="props.route"
      exact
      class="breadcrumbs__link"
      :class="classList"
    >{{ props.text }}</router-link>
    <span
      v-else
      class="breadcrumbs__link"
      :class="classList"
    >{{ props.text }}</span>
    <sm-icon
      v-if="showChevron"
      class="breadcrumbs__icon"
      name="ChevronRight"
    />
  </li>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { IBreadcrumbsItem } from '@/@types/components/ui/breadcrumbs';

import '@/components/ui/SmBreadcrumbs/style.scss';

// [START] Props
const props = withDefaults(defineProps<IBreadcrumbsItem>(), {
  showChevron: true,
  route: null
});
// [END] Props

// [START] Computed

const classList = computed((): string => {
  return [!props.route && 'breadcrumbs__link--disabled']
    .filter(Boolean)
    .join(' ');
});
// [END] Computed
</script>
