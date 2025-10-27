<template>
  <button
    class="second-button"
    :tab-index="props.tabIndex"
    :aria-label="ariaLabel"
    :disabled="props.disabled"
    role="button"
    @click="handleClick"
    @keydown.enter="handleKeyDownEnter"
    @keyup.space="handleKeyUpSpace"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { ISecondButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/SmSecondButton/style.scss';

// [START] Props
const props = withDefaults(defineProps<ISecondButtonProps>(), {
  // text: '',
  disabled: false,
  tabIndex: 0,
  ariaLabel: null,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'click' | 'keydown.enter' | 'keydown.space'): void;
}>();
// [END] Emits

// [START] Computed
const ariaLabel = computed((): string => props.ariaLabel || '');
// [END] Computed

// [START] Methods
const handleClick = (): void => emits('click');
const handleKeyDownEnter = (): void => emits('keydown.enter');
const handleKeyUpSpace = (): void => emits('keydown.space');
// [END] Methods
</script>
