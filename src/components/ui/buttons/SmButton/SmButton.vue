<template>
  <button
    :type="props.nativeType"
    class="button"
    :class="className"
    :disabled="disabled"
    :title="title"
    role="button"
    :tab-index="props.tabIndex"
    :aria-label="ariaLabel"
    @click="handleClick"
    @keydown.enter="handleKeyDownEnter"
    @keyup.space="handleKeyUpSpace"
  >
    <ArrowPathIcon
      v-if="props.loading"
      class="button__loading"
    />
    <slot v-else></slot>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { ArrowPathIcon } from '@heroicons/vue/24/outline'; // TODO: Удалить. Заменить на наш прелоадер

import { IButtonProps, ButtonType } from '@/@types/components/ui/buttons'

import '@/components/ui/buttons/SmButton/style.scss';

// [START] Props
const props = withDefaults(defineProps<IButtonProps>(), {
  nativeType: 'button',
  disabled: false,
  loading: false,
  title: null,
  tabIndex: 0,
  ariaLabel: null,
  size: 'auto',
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'click' | 'keydown.enter' | 'keydown.space'): void;
}>();
// [END] Emits

// [START] Computed properties
const typeClassMap: Record<ButtonType, string> = {
  primary: ' button--primary',
  secondary: ' button--secondary',
  success: ' button--success',
  error: ' button--error',
  warning: ' button--warning',
  info: ' button--info',
  text: ' button--text',
};

const className = computed((): string => {
  const { type, loading, disabled, size } = props;

  let className = typeClassMap[type] || '';

  className += loading ? ' button--loading' : '';
  className += disabled ? ' button--disabled' : '';
  className += size === 'small' ? ' button--small' : '';
  className += size === 'middle' ? ' button--middle' : '';
  className += size === 'big' ? ' button--big' : '';
  className += size === 'auto' ? ' button--auto' : '';

  return className;
});

const disabled = computed((): boolean => props.loading || props.disabled);
const title = computed((): string => props.title || '');
const ariaLabel = computed((): string => props.ariaLabel || '');
// [END] Computed properties

// [START] Methods
const handleClick = (): void => emits('click');
const handleKeyDownEnter = (): void => emits('keydown.enter');
const handleKeyUpSpace = (): void => emits('keydown.space');
// [END] Methods
</script>
