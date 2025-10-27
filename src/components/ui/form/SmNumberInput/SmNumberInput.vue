<template>
  <div
    class="the-number-input"
    :class="classList"
  >
    <div class="the-number-input__wrapper">
      <input
        v-model="value"
        ref="input"
        class="the-number-input__input"
      />
      <label
        v-if="label"
        v-html="label"
        class="the-number-input__label"
        @click="handleFocus()"
      ></label>
      <div
        v-if="showCancel"
        class="the-number-input__icon-wrap"
      >
        <sm-icon
          name="Cross"
          size="12"
          class="the-number-input__icon"
          @click="vModelValue = null"
        />
      </div>
    </div>
    <p
      v-if="shouldShowHint"
      class="the-number-input__hint"
    >
      {{ hint }}
    </p>
    <p
      v-if="error"
      class="the-number-input__error"
    >{{ error }}</p>
  </div>
</template>

<script lang="ts" setup>
import { INumberInputProps, NumberInputValue } from '@/@types/components/ui/forms';
import AutoNumeric, { Options } from 'autonumeric';

import { ref, computed, onMounted } from 'vue';

import SmIcon from '../../SmIcon/SmIcon.vue';

import './styles.scss';

const props = withDefaults(defineProps<INumberInputProps>(), {
  format: false,
  delimiterСharacter: ',.',
  parseNumber: false,
  disabled: false,
  options: {
    alwaysAllowDecimalCharacter: true,
    allowDecimalPadding: false,
    caretPositionOnFocus: 'end',
    currencySymbolPlacement: 's',
    decimalCharacterAlternative: ',',
    digitGroupSeparator: ' ',
    emptyInputBehavior: '0',
    watchExternalChanges: true,
    showWarnings: false,
  } as Options,
});

const emits = defineEmits<{
  (e: 'update:model-value', value: NumberInputValue): void;
}>();

const input = ref<HTMLInputElement | null>(null);
const autonumericInput = ref<AutoNumeric | null>(null);
const vModelValue = ref(props.modelValue);

const value = computed({
  get: () => {
    if (autonumericInput.value) {
      autonumericInput.value.set(props.modelValue);
    }

    return props.modelValue;
  },
  set: (value) => {
    if (!autonumericInput.value) return;

    let validateValue = (autonumericInput.value.getNumericString as any)(value);

    if (props.parseNumber) {
      validateValue = (autonumericInput.value.getNumber as any)(value);
    }

    emits('update:model-value', validateValue);
  },
});

const classList = computed(() => {
  return [
    (props.modelValue || props.modelValue === 0) &&
    'the-number-input--contented',
    props.error?.length && 'the-number-input--error',
  ]
    .filter(Boolean)
    .join(' ');
});

const shouldShowHint = computed(() => Boolean(props.hint && !props.error));

onMounted(() => {
  if (!input.value) return;

  autonumericInput.value = new AutoNumeric(input.value, props.options);
});

function handleFocus() {
  input.value?.focus();
}
</script>
