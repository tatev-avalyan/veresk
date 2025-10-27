<template>
  <button
    :type="props.nativeType"
    class="rounded-button"
    :class="className"
    :disabled="props.disabled"
    :title="props.title ? props.title : ''"
    role="button"
    :tab-index="props.tabIndex"
    :aria-label="props.ariaLabel ? props.ariaLabel : ''"
    @click="emits('click')"
    @keydown.enter="emits('keydown.enter')"
    @keyup.space="emits('keydown.space')"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { IRoundedButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/RoudedButton/style.scss';

const props = withDefaults(defineProps<IRoundedButtonProps>(), {
  nativeType: 'button',
  disabled: false,
  type: 'primary',
  title: null,
  tabIndex: 0,
  ariaLabel: null,
})

const emits = defineEmits<{
  (e: 'click'): void,
  (e: 'keydown.enter'): void,
  (e: 'keydown.space'): void,
}>()

const className = computed((): string => {
  let className = ''

  if (props.type === 'primary') {
    className += ' rounded-button--primary'
  }

  if (props.type === 'secondary') {
    className += ' rounded-button--secondary'
  }

  if (props.type === 'error') {
    className += ' rounded-button--error'
  }

  if (props.type === 'text') {
    className += ' rounded-button--text'
  }

  if (props.disabled) {
    className += ' rounded-button--disabled'
  }

  return className
})
</script>