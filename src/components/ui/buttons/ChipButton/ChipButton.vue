<template>
  <button
    :type="props.nativeType"
    class="chip-button"
    :class="className"
    :disabled="disabled"
    :title="props.title ? props.title : ''"
    role="button"
    :tab-index="props.tabIndex"
    :aria-label="props.ariaLabel ? props.ariaLabel : ''"
    @click="onClick()"
    @keydown.enter="onEnter()"
    @keyup.space="onSpace()"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { IChipButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/ChipButton/style.scss';

const props = withDefaults(defineProps<IChipButtonProps>(), {
  modelValue: false,
  nativeType: 'button',
  title: null,
  tabIndex: 0,
  ariaLabel: null,
})

const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void,
}>()

// const value = refs<boolean>(false)

const onClick = (): void => {
  emits('update:modelValue', !props.modelValue)
}

const onEnter = (): void => {
  emits('update:modelValue', !props.modelValue)
}

const onSpace = (): void => {
  emits('update:modelValue', !props.modelValue)
}

const className = computed((): string => {
  let className = ''

  if (props.modelValue) {
    className = ' chip-button--active'
  }

  return className
})
</script>