<template>
  <ThePopup
    :show="props.modelValue"
    class="test-popup"
    @close="onClose"
  >
    <p class="test-popup__content">
      Выделено: {{ props.count }}
    </p>

    <SmTextButton type="error">Отозвать права</SmTextButton>
  </ThePopup>
</template>

<script lang="ts" setup>
import ThePopup from '@/components/ui/ThePopup/ThePopup.vue'
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue'

import '@/components/TestPopup/style.scss';

const props = withDefaults(defineProps<{
  modelValue?: boolean
  count: number
}>(), {
  modelValue: false,
  count: 1
})

const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const onClose = (): void => {
  emits('update:modelValue', false)
}
</script>