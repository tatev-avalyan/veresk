<template>
  <div
    v-if="props.items.length"
    class="segmented-button-set"
  >
    <segmented-button
      v-for="(item, i) in props.items"
      :key="`segmented-button-${i}`"
      v-bind="{
        ...props.buttonProps,
        type: getType(i),
        modelValue: item.value
      }"
      class="segmented-button-set__button"
      @click="buttonClickHandler(i, item)"
    >
      <slot :item="item"></slot>
    </segmented-button>
  </div>
</template>

<script lang="ts" setup>
import { ISegmentedButtonSetProps, IItem, ISegmentedButtonSetClickEmitProps } from '@/@types/components/ui/buttons';

import SegmentedButton from '@/components/ui/buttons/SegmentedButton/SegmentedButton.vue';

import '@/components/ui/buttons/SegmentedButton/style.scss';

const props = withDefaults(defineProps<ISegmentedButtonSetProps>(), {
  items: () => [],
  buttonProps: null
})

const emits = defineEmits<{
  (e: 'click', { index, item }: ISegmentedButtonSetClickEmitProps): void,
}>()

// Methods

const getType = (index: number): string => {
  if (index === 0) {
    return 'left'
  }

  if (index === props.items.length - 1) {
    return 'right'
  }

  return 'middle'
}

const buttonClickHandler = (index: number, item: IItem) => {
  emits('click', { index, item })
}
</script>