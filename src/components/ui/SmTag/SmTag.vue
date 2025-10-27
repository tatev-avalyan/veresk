<template>
  <span
    class="label"
    :class="classList"
  >
    <slot></slot>
  </span>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { TagType } from "@/@types/components/ui/tags";

import '@/components/ui/SmTag/style.scss';

// [START] Props
const props = withDefaults(defineProps<{
  type: TagType
}>(), {
  type: 'neutral',
});
// [END] Props

// [START] Computed
const classList = computed(() => `label--${props.type}`);
// [END] Computed
</script>
