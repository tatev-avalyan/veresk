<template>
  <date-picker
    v-model.range="datepickerModel"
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
        <div class="date-picker__wrapper">
          <!-- Поле ввода -->
          <input
            ref="inputStart"
            :value="inputValue.start"
            type="text"
            autocomplete="off"
            :name="`${name}-start`"
            :required="props.required"
            :readonly="!props.manualInput"
            :placeholder="props.placeholder"
            :tabindex="props.tabIndex"
            :disabled="props.disabled"
            v-maska:[mask]
            class="date-picker__control"
            v-on="inputEvents.start"
          />

          <span
            v-show="(props.modelValue?.start && props.modelValue?.end)"
            class="date-picker__separator"
          >-</span>

          <input
            ref="inputEnd"
            :value="inputValue.end"
            type="text"
            autocomplete="off"
            :name="`${name}-end`"
            :required="props.required"
            :readonly="!props.manualInput"
            :placeholder="props.placeholder"
            :tabindex="props.tabIndex"
            :disabled="props.disabled"
            class="date-picker__control"
            v-on="inputEvents.end"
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
  </date-picker>
</template>

<script
  lang="ts"
  setup
>
import { vMaska } from 'maska';
import { IDatepickerRangeProps, DatepickerRangeModelValue, PopoverProp } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  computed,
  getCurrentInstance,
  ref,
  defineEmits,
  watch,
  inject,
  nextTick,
} from 'vue';
import { DatePicker } from 'v-calendar';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/form/SmDatepicker/style.scss';

const dayjs: any = inject('dayjs')

// [START] Props
const props = withDefaults(defineProps<IDatepickerRangeProps>(), {
  modelValue: '',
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
  (e: 'update:modelValue', value: DatepickerRangeModelValue): void;
}>();
// [END] Emits

// [START] Variables
const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);
const root = ref<HTMLElement | null>(null);
const inputStart = ref<HTMLElement | null>(null);
const inputEnd = ref<HTMLElement | null>(null);
const datepickerModel = ref<DatepickerRangeModelValue>('');
const debounce = 300;

// [START] Computed
const classList = computed(() => {
  return [
    props.modelValue !== '' && 'date-picker--contented',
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
    // visibility: 'focus',
    visibility: 'click',
  }
})
const datepickerMasks = computed(() => ({
  // input: props.displayFormat || 'MMMM YYYY',
  input: props.modelFormat || 'DD.MM.YYYY'
}))
// [END] Computed

// [START] Methods
const handleClick = () => {
  inputStart.value?.focus();
};

const handleCancel = (): void => {
  datepickerModel.value = '';
  emits('update:modelValue', datepickerModel.value);
};
// [END] Methods

watch(
  datepickerModel,
  (val) => {
    nextTick(() => {
      if (val && val !== '') {
        emits('update:modelValue', {
          start: dayjs(val.start).format(datepickerMasks.value.input),
          end: dayjs(val.end).format(datepickerMasks.value.input)
        })
      } else {
        handleCancel()
      }
    })
  }
)
</script>
