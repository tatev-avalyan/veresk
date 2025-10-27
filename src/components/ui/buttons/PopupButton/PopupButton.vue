<template>
  <div class="popup-button">
    <button
      :type="props.nativeType"
      :title="props.title ? props.title : ''"
      role="button"
      :tab-index="props.tabIndex"
      :aria-label="props.ariaLabel ? props.ariaLabel : ''"
      class="popup-button__button"
      @click="emits('click')"
    >
      <sm-icon
        :name="iconName"
        size="12"
        class="popup-button__icon"
      />
    </button>
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { IPopupButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/PopupButton/style.scss';

const props = withDefaults(defineProps<IPopupButtonProps>(), {
  nativeType: 'button',
  disabled: false,
  loading: false,
  type: 'primary',
  title: null,
  tabIndex: 0,
  ariaLabel: null,
  iconName: null
})

const emits = defineEmits<{
  (e: 'click'): void,
}>()

const iconName = computed((): string => {
  return props.iconName || 'Cross'
})
</script>