<template>
  <button
    :type="props.nativeType"
    class="sm-text-button"
    :class="className"
    :disabled="props.disabled"
    :title="props.title ? props.title : ''"
    role="button"
    :tab-index="props.tabIndex"
    :aria-label="props.ariaLabel ? props.ariaLabel : ''"
    @keydown.enter="emits('keydown.enter')"
    @keyup.space="emits('keydown.space')"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts" setup>
import { ITextButtonProps } from '@/@types/components/ui/buttons';

import { computed } from 'vue';

import '@/components/ui/buttons/SmTextButton/style.scss';


const props = withDefaults(defineProps<ITextButtonProps>(), {
  nativeType: 'button',
  disabled: false,
  type: 'primary',
  title: null,
  tabIndex: 0,
  ariaLabel: null,
});

const emits = defineEmits(['keydown.enter', 'keydown.space']);

const className = computed((): string => {
  let className = '';

  if (props.type === 'primary') {
    className += ' sm-text-button--primary';
  }

  if (props.type === 'secondary') {
    className += ' sm-text-button--secondary';
  }

  if (props.type === 'success') {
    className += ' sm-text-button--success';
  }

  if (props.type === 'error') {
    className += ' sm-text-button--error';
  }

  if (props.type === 'warning') {
    className += ' sm-text-button--warning';
  }

  if (props.type === 'info') {
    className += ' sm-text-button--info';
  }

  if (props.disabled) {
    className += ' sm-text-button--disabled';
  }

  return className;
});
</script>
