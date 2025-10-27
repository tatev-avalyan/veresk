<template>
  <div :class="checkboxClasses">
    <sm-icon
      :name="iconName"
      :size="iconSize"
      role="checkbox"
      :tabindex="props.tabIndex"
      :aria-checked="props.modelValue"
      :aria-labelledby="id"
      class="checkbox__control"
      @click="handleCheck"
    />
    <label
      v-if="props.label"
      :id="id"
      class="checkbox__label"
      v-html="props.label"
      @click="handleCheck"
    ></label>
  </div>
</template>

<script lang="ts" setup>
import { ICheckboxProps } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  defineEmits,
  computed,
  getCurrentInstance,
  ref,
} from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/form/TheCheckbox/style.scss';

// [START] Props
const props = withDefaults(defineProps<ICheckboxProps>(), {
  modelValue: false,
  fill: false,
  size: 'small',
  label: null,
  tabIndex: 0,
  ariaLabelledby: '',
  disabled: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'update:fill', value: boolean): void;
}>();
// [END] Emits

const instance = getCurrentInstance();
const uid = ref(instance?.uid);

// [START] Computed
const checkboxClasses = computed(() => {
  const classes = {
    checkbox: true,
    'checkbox--small': props.size === 'small',
    'checkbox--big': props.size === 'big',
    'checkbox--disabled': props.disabled,
  };
  return classes;
});

const iconName = computed(() => {
  if (props.fill) return 'CheckboxSquare';
  return props.modelValue ? 'CheckboxCheck' : 'CheckboxEmpty';
});

const iconSize = computed(() => (props.size === 'big' ? 24 : 16));

const id = computed(() =>
  props.ariaLabelledby ? props.ariaLabelledby : `checkbox-${uid.value}`,
);
// [END] Computed

// [START] Methods
const handleCheck = () => {
  if (props.disabled) return;
  if (props.fill) {
    emits('update:fill', !props.fill);
    return;
  }
  emits('update:modelValue', !props.modelValue);
};
// [END] Methods
</script>
