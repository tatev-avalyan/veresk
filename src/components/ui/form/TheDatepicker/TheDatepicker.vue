<template>
  <div class="datepicker">
    <label
      v-if="props.label"
      class="datepicker__label"
      :class="{ active: props.modelValue }"
    >{{ label }}</label>
    <VueDatePicker
      input-class-name="datepicker-input"
      menu-class-name="datepicker-menu"
      calendar-class-name="datepicker-calendar"
      calendar-cell-class-name="datepicker-cell"
      ref="datepicker"
      :transitions="false"
      :dark="true"
      :auto-apply="true"
      :model-value="datepickerValue"
      :range="props.range"
      :clearable="props.clearable"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :max-date="props.maxDate"
      :min-date="props.minDate"
      :readonly="props.readonly"
      :required="props.required"
      :state="props.state"
      :locale="language"
      :format="props.format"
      :enable-time-picker="props.enableTimePicker"
      :model-type="props.modelType"
      @update:model-value="handleUpdateDate"
      @cleared="handlerClearValue"
      @closed="handleCloseDatepicker"
    />
  </div>
</template>

<script lang="ts" setup>
import { IDatepickerProps } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  defineEmits,
  ref,
  defineExpose,
  computed,
} from 'vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import { isArray } from 'lodash';

import '@vuepic/vue-datepicker/dist/main.css';
import '@/components/ui/form/TheDatepicker/style.scss';

// [START] Props
const props = withDefaults(defineProps<IDatepickerProps>(), {
  modelValue: '',
  label: '',
  range: false,
  clearable: true,
  placeholder: '',
  disabled: false,
  readonly: false,
  required: false,
  state: null,
  format: 'dd.MM.yyyy',
  enableTimePicker: false,
  modelType: 'dd.MM.yyyy',
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: Date | string[] | string): void;
  (e: 'close' | 'clear'): void;
}>();
// [END] Emits

// [START] Variables
const datepicker = ref(null);
// [END] Variables

// [START] Computed
const datepickerValue = computed(() => {
  return props.range && typeof props.modelValue === 'string'
    ? props.modelValue.split('-')
    : props.modelValue;
});

const language = computed((): string => {
  return localStorage.getItem('language') || '';
});
// [END] Computed

// [START] Methods
const handleUpdateDate = (value: string | string[]): void => {
  const selectedValue = isArray(value) ? value.join('-') : value;
  emits('update:modelValue', selectedValue);
};

const handlerClearValue = (): void => {
  emits('update:modelValue', '');
  emits('clear');
};

const handleCloseDatepicker = (): void => {
  emits('close');
};

defineExpose({
  datepicker,
});
// [END] Methods
</script>
