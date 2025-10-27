<template>
  <textarea
    v-model="value"
    ref="root"
    class="textarea"
    :style="{
      height: areaHeight
    }"
    rows="1"
    @input="handleInput($event)"
    @keyup="handleKeyup($event)"
  ></textarea>
</template>

<script lang="ts" setup>
import { ITextareaProps } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  defineEmits,
  ref,
  nextTick,
  watch,
  defineExpose
} from 'vue'

import '@/components/ui/form/SmTextarea/style.scss'

// Props

const props = withDefaults(defineProps<ITextareaProps>(), {
  modelValue: '',
  autoHeight: false
})

// Emits

const emits = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'keyup', value: KeyboardEvent): void
}>()

// Data
const root = ref<HTMLElement | null>(null)
const value = ref<string>('')
const areaHeight = ref<Partial<CSSStyleDeclaration>>('auto')

// Watchers

watch(
  () => props.modelValue,
  (newVal: string, oldVal: string) => {
    if (newVal !== oldVal) {
      value.value = newVal

      if (props.autoHeight) {
        setAreaHeight()
      }
    }
  }
)

// Methods

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement

  if (props.autoHeight) {
    setAreaHeight()
  }

  emits('update:modelValue', target.value)
}

const handleKeyup = (event: KeyboardEvent) => {
  emits('keyup', event)
}

const setAreaHeight = () => {
  areaHeight.value = 'auto';

  nextTick(() => {
    if (root.value) {
      areaHeight.value = `${root.value.scrollHeight + 2}px`;
    }
  })
}

// Hooks

// eslint-disable-next-line vue/no-setup-props-destructure
value.value = props.modelValue

if (props.autoHeight && props.modelValue.length) {
  setAreaHeight()
}

// Вызов методов из родительского компонента

defineExpose({
  setAreaHeight
});
</script>