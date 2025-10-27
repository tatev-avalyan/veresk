<template>
  <button
    :type="props.nativeType"
    class="segmented-button"
    :class="className"
    role="button"
    :disabled="disabled"
    :title="props.title ? props.title : ''"
    :tab-index="props.tabIndex"
    :aria-label="props.ariaLabel ? props.ariaLabel : ''"
    @click="onClick()"
    @keydown.enter="emits('keydown.enter')"
    @keyup.space="emits('keydown.space')"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { ISegmentedButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/SegmentedButton/style.scss';

const props = withDefaults(defineProps<ISegmentedButtonProps>(), {
  modelValue: false,
  nativeType: 'button',
  disabled: false,
  loading: false,
  title: null,
  tabIndex: 0,
  ariaLabel: null
})

const emits = defineEmits<{
  // (e: 'click' ): void,
  (e: 'update:modelValue', value: boolean): void,
  (e: 'keydown.enter'): void,
  (e: 'keydown.space'): void,
}>()

const className = computed((): string => {
  let className = ''

  if (props.modelValue) {
    className += ' segmented-button--active'
  }

  if (props.type === 'left') {
    className += ' segmented-button--left'
  }

  if (props.type === 'middle') {
    className += ' segmented-button--middle'
  }

  if (props.type === 'right') {
    className += ' segmented-button--right'
  }

  return className
})

const onClick = (): void => {
  // emits('click')
  emits('update:modelValue', !props.modelValue)
}
</script>