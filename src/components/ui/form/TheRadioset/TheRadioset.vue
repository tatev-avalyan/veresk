<template>
  <div class="radioset">
    <TheRadiobutton
      v-for="(item, i) in props.list"
      :key="`radioset-item-${i}`"
      :model-value="value === item.dataValue"
      :data-value="item.dataValue"
      :size="props.size"
      :label="item.label || ''"
      :disabled="item.disabled || false"
      :tab-index="item.tabIndex || 0"
      :aria-labelledby="item.ariaLabelledby || id(i)"
      class="radioset__radiobutton"
      @checked="onRadio($event)"
    />
  </div>
</template>

<script lang="ts" setup>
import { IRadiobuttonReturnedItem, IRadiosetProps } from '@/@types/components/ui/forms';

import {
  withDefaults,
  defineProps,
  getCurrentInstance,
  ref,
  defineEmits,
  watch,
} from 'vue';

import TheRadiobutton from '@/components/ui/form/TheRadiobutton/TheRadiobutton.vue';

import '@/components/ui/form/TheRadioset/style.scss';

const props = withDefaults(defineProps<IRadiosetProps>(), {
  modelValue: '',
  list: () => [],
  size: 'small',
});

const emits = defineEmits<{
  (e: 'update:modelValue', value: any): void;
  (e: 'check', value: boolean): void;
}>();

const instance = getCurrentInstance();
const uid = ref(instance?.uid);

const id = (index: number): string => {
  return `radioset-${uid.value}-${index}`;
};
const value = ref<string | number | boolean>(props.modelValue);

// [START] Watch
watch(
  () => props.modelValue,
  () => {
    value.value = props.modelValue;
  },
);
// [END] Watch

const onRadio = (event: IRadiobuttonReturnedItem): void => {
  emits('update:modelValue', event.dataValue);
  emits('check', event.dataValue);
};
</script>
