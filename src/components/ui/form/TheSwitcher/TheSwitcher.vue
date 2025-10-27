<template>
  <div
    class="switcher"
    :class="classList"
    :tabIndex="props.tabIndex"
    @click="handleSwitch"
    @keypress.space="handleSwitch"
  >
    <span class="switcher__control">
      <sm-icon
        v-if="props.showIcon"
        :name="iconName"
        size="10"
        class="switcher__icon"
      />
    </span>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { ISwitcherProps } from '@/@types/components/ui/forms';

import '@/components/ui/form/TheSwitcher/style.scss';

const props = withDefaults(defineProps<ISwitcherProps>(), {
  modelValue: false,
  showIcon: false,
  tabIndex: 0,
  disabled: false,
});
// [END] Types and interfaces

// [START] Emit
const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'switch', value: boolean): void;
}>();
// [END] Emit

// [START] Computed
const classList = computed((): string => {
  return [
    props.modelValue ? 'switcher--on' : 'switcher--off',
    props.showIcon ? 'switcher--has-icon' : '',
    props.disabled ? 'switcher--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');
});

const iconName = computed((): string => {
  return props.modelValue ? 'Check' : 'Cross'; // почему с большой буквы?
});
// [END] Computed

// [START] Methods
const handleSwitch = () => {
  if (props.disabled) return;
  emits('update:modelValue', !props.modelValue);
  emits('switch', !props.modelValue);
};
// [END] Methods
</script>
