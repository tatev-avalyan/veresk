<template>
  <div :class="['radiobutton', className]">
    <sm-icon
      :name="iconName"
      :size="iconSize"
      role="radio"
      :tabindex="props.tabIndex"
      :aria-checked="props.modelValue"
      :aria-labelledby="id"
      :data-value="props.dataValue"
      class="radiobutton__control"
      @click="handleRadio"
    />
    <label
      v-if="props.label"
      :id="id"
      class="radiobutton__label"
      v-html="props.label"
      @click="handleRadio"
    ></label>
  </div>
</template>

<script lang="ts" setup>
import { IRadiobuttonProps, IRadiobuttonReturnedItem } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  computed,
  getCurrentInstance,
  ref,
  defineEmits,
} from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon';

import '@/components/ui/form/TheRadiobutton/style.scss';

// [START] Props
const props = withDefaults(defineProps<IRadiobuttonProps>(), {
  modelValue: false,
  tabIndex: 0,
  ariaLabelledby: '',
  label: '',
  dataValue: false,
  size: 'small',
  disabled: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'checked', value: IRadiobuttonReturnedItem): void;
}>();
// [END] Emits

const instance = getCurrentInstance();
const uid = ref(instance?.uid);

// [START] Computed
const className = computed(() => {
  const sizeClass =
    props.size === 'small' ? 'radiobutton--small' : 'radiobutton--big';
  const disabledClass = props.disabled ? 'radiobutton--disabled' : '';
  return `${sizeClass} ${disabledClass}`.trim();
});

const iconName = computed(() => {
  return props.modelValue ? 'RadiobuttonFlag' : 'RadiobuttonEmpty';
});

const iconSize = computed(() => (props.size === 'big' ? 24 : 16));

const id = computed(() =>
  props.ariaLabelledby ? props.ariaLabelledby : `radiobutton-${uid.value}`,
);

// [END] Computed

// [START] Methods
const handleRadio = () => {
  if (props.disabled) return;

  emits('checked', {
    modelValue: !props.modelValue,
    dataValue: props.dataValue,
  });
};
// [END] Methods
</script>
