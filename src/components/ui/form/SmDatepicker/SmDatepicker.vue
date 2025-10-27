<template>
  <!-- TODO: Set operation on key "modelValue" failed: target is readonly. -->
  <DatePicker
    v-model="datepickerModel"
    mode="date"
    :masks="datepickerMasks"
    :popover="popoverOptions"
    :input-debounce="debounce"
    :max-date="maxDate"
    :columns="props.columns"
    class="date-picker__root"
  >
    <template #default="{ inputValue, inputEvents }">
      <div
        class="date-picker"
        :class="classList"
        ref="root"
      >
        <!-- v-on-click-outside="handleClickOutside" -->
        <div class="date-picker__wrapper">
          <!-- Поле ввода -->
          <input
            ref="input"
            :value="inputValue || props.modelValue"
            type="text"
            autocomplete="off"
            :name="name"
            :required="props.required"
            :readonly="!props.manualInput"
            :placeholder="props.placeholder"
            :tabindex="props.tabIndex"
            :disabled="props.disabled"
            v-maska:[mask]
            class="date-picker__control"
            @input="handleInput($event as InputEvent)"
            v-on="inputEvents"
          />

          <!-- Лейбл -->
          <label
            v-if="props.label"
            :for="id"
            class="date-picker__label"
            v-html="props.label"
            @click="handleClick"
          ></label>

          <!-- Иконка отмены -->
          <sm-icon
            v-if="shouldShowCancelIcon"
            name="Cross"
            size="24"
            class="date-picker__icon"
            @click="handleCancel"
          />

          <!-- Иконка календаря -->
          <sm-icon
            name="Calendar"
            size="24"
            class="date-picker__icon"
            @click="handleClick"
          />
        </div>

        <!-- Подсказки и сообщения об ошибке -->
        <p
          v-if="shouldShowHint"
          class="date-picker__hint"
        >
          {{ props.hint }}
        </p>
        <p
          v-if="props.error"
          class="date-picker__error"
        >{{ props.error }}</p>
      </div>
    </template>
  </DatePicker>
</template>

<script
  lang="ts"
  setup
>
import { vMaska } from 'maska';
import { IDatepickerProps, DatepickerModelValue, PopoverProp } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  computed,
  getCurrentInstance,
  ref,
  defineEmits,
} from 'vue';
import { DatePicker } from 'v-calendar';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/form/SmDatepicker/style.scss';
import { DatePickerModel } from 'v-calendar/dist/types/src/use/datePicker';


// [START] Props
const props = withDefaults(defineProps<IDatepickerProps>(), {
  modelValue: null,
  required: false,
  cancelable: false,
  disabled: false,
  tabIndex: 0,
  manualInput: false,
  range: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: DatepickerModelValue): void;
}>();
// [END] Emits

// [START] Variables
const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);
const root = ref<HTMLElement | null>(null);
const input = ref<HTMLElement | null>(null);
const datepickerModel = ref<DatePickerModel>(null);
const debounce = 300;

// [START] Computed
const mask = computed(() => ({
  mask: props.mask || '##.##.####'
}))

const classList = computed(() => {
  return [
    props.modelValue && 'date-picker--contented',
    props.error?.length && 'date-picker--error',
  ]
    .filter(Boolean)
    .join(' ');
});

const shouldShowCancelIcon = computed(() => props.cancelable && props.modelValue);
const shouldShowHint = computed(() => props.hint && !props.error);
const id = computed(() => props.id || `date-picker-${uid.value}`);
const name = computed(() => props.name || `date-picker-${uid.value}`);
const maxDate = computed((): Date | null => props.maxDate || null)
const popoverOptions = computed((): PopoverProp => {
  return props.popoverOptions || {
    visibility: 'focus',
  }
})
const datepickerMasks = computed(() => ({
  input: props.format || 'DD.MM.YYYY'
}))
// [END] Computed

// [START] Methods
const handleClick = () => {
  input.value?.focus();
};

const handleCancel = (): void => {
  datepickerModel.value = null;

  emits('update:modelValue', null);
};

const handleInput = ($event: InputEvent) => {
  const targetValue = ($event.target as HTMLInputElement).value;

  emits('update:modelValue', targetValue);
};
// [END] Methods
</script>
