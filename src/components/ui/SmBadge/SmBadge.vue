<template>
  <!-- NOTE: Для варианта с большим шрифтом, просто увеличивайте шрифт -->
  <div
    class="badge"
    :class="badgeClasses"
    :title="props.title"
  >
    <template v-if="shouldDisplayValue && props.value">
      {{ props.value }}
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { IBadgeProps } from '@/@types/components/ui/badges';

import '@/components/ui/SmBadge/style.scss';

// [START] Props
const props = withDefaults(defineProps<IBadgeProps>(), {
  size: 'small',
  value: '',
  title: '',
});
// [END] Props

// [START] Computed
const shouldDisplayValue = computed(() => props.size !== 'small');

const badgeClasses = computed(() => {
  return {
    'badge--small': props.size === 'small',
    'badge--middle': props.size === 'middle',
    'badge--big': props.size === 'big',
  };
});
// [END] Computed
</script>
