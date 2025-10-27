<template>
  <div
    ref="root"
    class="textarea-alt"
    :class="classList"
  >
    <!-- v-on-click-outside="handleClickOutside" -->
    <div class="textarea-alt__wrapper">

      <textarea
        ref="textarea"
        :value="inputValue"
        class="textarea-alt__control"
        :style="{
          height: areaHeight
        }"
        rows="1"
        @input="handleInput($event as InputEvent)"
      ></textarea>

      <!-- Лейбл -->
      <label
        v-if="props.label"
        :for="id"
        class="textarea-alt__label"
        v-html="props.label"
        @click="handleFocus"
      ></label>

      <!-- Иконка отмены -->
      <div
        v-if="shouldShowCancelIcon"
        class="textarea-alt__icon-wrap"
      >
        <sm-icon
          name="Cross"
          size="12"
          class="textarea-alt__icon"
          @click="handleCancel"
        />
      </div>
    </div>

    <!-- Подсказки и сообщения об ошибке -->
    <p
      v-if="shouldShowHint"
      class="textarea-alt__hint"
    >
      {{ props.hint }}
    </p>
    <p
      v-if="props.error"
      class="textarea-alt__error"
    >
      {{ props.error }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { ITextareaAltProps } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  defineEmits,
  ref,
  nextTick,
  computed,
  getCurrentInstance
} from 'vue'

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/form/SmTextareaAlt/style.scss'

// Props

const props = withDefaults(defineProps<ITextareaAltProps>(), {
  modelValue: '',
  autoHeight: false,
  label: '',
  id: '',
  showCancel: false,
  hint: null,
  error: null
})

// Emits

const emits = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

// Data

const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);

const root = ref<HTMLElement | null>(null);
const textarea = ref<HTMLElement | null>(null)

const areaHeight = ref<Partial<CSSStyleDeclaration>>('auto')

// Computed

const inputValue = computed((): string => (
  props.modelValue
));
const id = computed(() => props.id || `textarea-${uid.value}`);
const shouldShowCancelIcon = computed(
  () => (props.showCancel) && props.modelValue
);
const shouldShowHint = computed(() => props.hint && !props.error);
const classList = computed(() => {
  return [
    props.modelValue && 'textarea-alt--contented',
    props.error && 'textarea-alt--error',
  ]
    .filter(Boolean)
    .join(' ');
});

// Methods

const handleFocus = (): void => {
  textarea.value?.focus();
};

const handleInput = (event: InputEvent) => {
  const target = event.target as HTMLInputElement

  if (props.autoHeight) {
    setAreaHeight()
  }

  emits('update:modelValue', target.value)
}

const handleCancel = (): void => {
  emits('update:modelValue', '');
};

const setAreaHeight = () => {
  areaHeight.value = 'auto'

  nextTick(() => {
    if (textarea.value) {
      // 18 - label line-height
      areaHeight.value = `${textarea.value.scrollHeight + 2}px`
    }
  })
}

if (props.autoHeight && !!props.modelValue) {
  setAreaHeight()
}
</script>